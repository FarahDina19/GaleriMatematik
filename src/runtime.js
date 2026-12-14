// Minimal runtime for the gallery's Design-component templates, rendered with Preact.
// Supports: {{ dotted.path }} bindings, <sc-for list as>, <sc-if value>, <dc-import name>, on* events.
import { h, render, Component } from 'preact';

const TPL = {};       // name -> parsed template root nodes
const LOGIC = {};     // name -> Logic class

class DCLogic {
  constructor(props) { this.props = props || {}; this.state = {}; }
  setState(patch) {
    Object.assign(this.state, typeof patch === 'function' ? patch(this.state) : patch);
    if (this.__host) this.__host.forceUpdate();
  }
}
window.DCLogic = DCLogic;

const ONE = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;
const ANY = /\{\{\s*([^}]+?)\s*\}\}/g;

function lookup(expr, scope) {
  if (expr === 'true') return true;
  if (expr === 'false') return false;
  if (/^-?\d+(\.\d+)?$/.test(expr)) return parseFloat(expr);
  let v = scope;
  for (const k of expr.split('.')) { if (v == null) return undefined; v = v[k]; }
  return v;
}

function attrValue(raw, scope) {
  const m = raw.match(ONE);
  if (m) return lookup(m[1], scope);
  return raw.replace(ANY, (_, e) => { const v = lookup(e, scope); return v == null ? '' : String(v); });
}

function toVNodes(nodes, scope, key) {
  const out = [];
  nodes.forEach((n, i) => {
    const v = toVNode(n, scope, key + '.' + i);
    if (Array.isArray(v)) out.push(...v); else if (v != null) out.push(v);
  });
  return out;
}

function toVNode(n, scope, key) {
  if (n.nodeType === 3) {
    const t = n.nodeValue;
    return t.indexOf('{{') < 0 ? t : t.replace(ANY, (_, e) => { const v = lookup(e, scope); return v == null ? '' : String(v); });
  }
  if (n.nodeType !== 1) return null;
  const tag = n.localName;
  const kids = Array.from(n.childNodes);

  if (tag === 'sc-for') {
    const list = attrValue(n.getAttribute('list'), scope) || [];
    const as = n.getAttribute('as');
    return list.flatMap((item, i) => toVNodes(kids, Object.assign(Object.create(scope), { [as]: item }), key + '#' + i));
  }
  if (tag === 'sc-if') {
    return attrValue(n.getAttribute('value'), scope) ? toVNodes(kids, scope, key) : null;
  }

  const props = { key };
  for (const a of Array.from(n.attributes)) {
    if (a.name.startsWith('hint-')) continue;
    let name = a.name;
    const val = attrValue(a.value, scope);
    if (/^on[a-z]/i.test(name)) { if (typeof val === 'function') props[name.toLowerCase()] = val; continue; }
    props[name] = val;
  }

  if (tag === 'dc-import') {
    const name = props.name; delete props.name;
    return h(DCHost, { key, __name: name, ...props });
  }
  return h(tag, props, ...toVNodes(kids, scope, key));
}

class DCHost extends Component {
  constructor(props) {
    super(props);
    const L = LOGIC[props.__name];
    this.logic = new L(clean(props));
    this.logic.__host = this;
  }
  componentDidMount() { this.logic.componentDidMount && this.logic.componentDidMount(); }
  componentWillUnmount() { this.logic.componentWillUnmount && this.logic.componentWillUnmount(); }
  render(props) {
    this.logic.props = clean(props);
    const vals = this.logic.renderVals ? this.logic.renderVals() : {};
    const nodes = toVNodes(TPL[props.__name], vals, props.__name);
    return nodes.length === 1 ? nodes[0] : h('div', { style: 'display:contents' }, ...nodes);
  }
}

function clean(p) {
  const o = {};
  for (const k in p) if (k !== '__name' && k !== 'key' && k !== 'children') o[k] = p[k];
  return o;
}

window.DCBoot = function (names, mount) {
  for (const name of names) {
    const tpl = document.getElementById('tpl-' + name);
    TPL[name] = Array.from(tpl.content.childNodes);
    LOGIC[name] = window['DC_' + name];
  }
  render(h(DCHost, { __name: mount }), document.getElementById('app'));
};
