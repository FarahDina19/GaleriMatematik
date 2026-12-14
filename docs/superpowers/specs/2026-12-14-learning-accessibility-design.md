# Approved review fixes

Intent: implement the recommendations accepted by the user in chat for TVET learners.
Approach: targeted changes in the existing static HTML and gallery source templates; preserve styling and languages. A rewrite or new platform adds unnecessary risk.
Scope: strict full-number validation; explicit next question and hints; correct complex-number analogies and imaginary-part terminology; keyboard model rotation, reduced motion, main landmark and skip link; narrow-screen grid; truthful module availability, descriptions and difficulty wording; one open-module action.
Constraints: no automatic deployment or main-branch changes. No new production dependencies.
Acceptance: invalid expressions never earn marks; valid decimals and multiple roots work; feedback remains until learner advances; gallery operates by keyboard and at 320px; source and generated gallery agree.
