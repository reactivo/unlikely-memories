// The plan of "hail2612030826" (BRIEF.md §2): one grid for each floor, a row of room ids for each row of squares, "." for an empty square. Written by tools/world.mjs add
// from the hand-in.
export default {
  "0": [
    ". . . . street .",
    ". bar dining_room ballroom front_hall cloakroom",
    "larder kitchen back_hall . . .",
    "greenhouse vegetable_patch yard . . .",
    ". shed . . . ."
  ],
  "1": [". . . . . .", ". . . . . .", ". . stairs . . .", ". . . . . .", ". . . . . ."],
  "2": [". . . . . .", ". . . . . .", ". . landing bedroom . .", ". . . . . .", ". . . . . ."],
  "3": [". . . . . .", ". . . . . .", ". . attic . . .", ". . . . . .", ". . . . . ."],
  "-1": [". . . . . .", ". cellar . . . .", ". . . . . .", ". . . . . .", ". . . . . ."]
};
