# Methodology / AI-powered workflow story
1. Problem framing: coaches review VODs but utility coverage and tendency
   leans stay in their heads. We modelled three computable questions:
   Is every choke covered? Is this Operator angle worth holding?
   How hard does the opponent lean to one plan?
2. Core math was written as a pure, DOM-free module (lib/scout.mjs) so every
   score is unit-tested (test/scout.test.mjs, node:test) before UI wiring.
3. JetBrains WebStorm workflow: static-web project, run configurations for
   the built-in server + Node tests (.idea/runConfigurations), inspections
   and formatting on commit.
4. Honesty rules: synthetic demo data is labelled in the UI; the board is an
   abstract training diagram, not a game map asset; no opponent data is
   scraped — coaches enter their own VOD counts.
5. Next steps if selected: GRID data import for tendency counts, per-map
   boards with licensed assets, saved opponent profiles.
