/**
 * The ten levels.
 *
 * Authored as five screens of twenty columns each, because that is exactly
 * what the player sees at a time: a level drawn any other way is a level
 * nobody can picture. They are joined here into the hundred-wide rows the
 * physics wants.
 *
 * Our own layouts, in the original's vocabulary. `levels.test.ts` checks every
 * one of them for the things that are easy to get wrong by hand — a floor you
 * can see through, a start inside a wall, a trophy or door that cannot be
 * reached — and those checks caught nine faults in the first draft of this
 * file, so none of it is as obvious as it looks.
 *
 * Creatures arrive at level five, with the gun. One that turns up before you
 * can answer it is just a wall that moves.
 */
import type { Level } from './level'

export const LEVELS: readonly Level[] = [
  {
    name: "The Way In",
    theme: { frame: 'red', platform: 'red' },
    start: { x: 2, y: 8 },
    rows: [
      "                                                                                                    ",
      "       3     3     3     3     33    3     3     3           33          3     3     3              ",
      "                33            ####                     3    ####   3 T3     33            ####      ",
      "      33       ####                           33 3                 ######  ####            33       ",
      "     ####            33          33          #####                               33                 ",
      "                    ####        ####    3333                   44     3333      ####                ",
      "         33                             ####           33     #####   ####              55 3        ",
      "        ####            33                            ####                             #####        ",
      "   3                   ####                                                44                 D     ",
      "#############################^^##############^^##########^^###################^^####################",
    ],
  },
  {
    name: "Over the Coals",
    theme: { frame: 'red', platform: 'purple' },
    start: { x: 2, y: 8 },
    rows: [
      "                                                                                                    ",
      "                                                       3333                                         ",
      "       3  3333     3     3  3333     3  3333     3     ####  3  T  3  3333     3    3####           ",
      "          ####              #####       ####        3333       #####  ####           33             ",
      "                33                            33    #####                             5#####        ",
      "          33 3 ####   33 3          33       ####                 33     3443           35 3        ",
      "         #####        ####         ####       33 3               ####   #####    33                 ",
      "                                             #####                              ####        6       ",
      "   3                                                                                      D         ",
      "#######################^^######^^##############^^####################^^#########^^##################",
    ],
  },
  {
    name: "Wet Feet",
    theme: { frame: 'blue', platform: 'blue' },
    start: { x: 2, y: 8 },
    rows: [
      "                                                                                                    ",
      "   !     !   3    3      !       !         3     !     3     3 !      !  3     3 33  3     3        ",
      "                    ####                                           3T 3         ####                ",
      "     ####            33            ####      33        3333       ######                3553        ",
      "      33  3333            3     3   33      #####      ####           3333              #####       ",
      "          ####             #####                               44     ####                 33       ",
      "       3333     33           3 3              33    33 3      #####         33            ####      ",
      "       #####   ####                          ####  #####           ###     ####              D      ",
      "     3                                                                                              ",
      "#########################~~######~~#############~~###############~~######~~#########################",
    ],
  },
  {
    /*
     * The flying level, rebuilt.
     *
     * It was reported as "very easy", and it was: a long floor of fire with
     * nothing above it, so the whole level was hold UP and hold RIGHT for
     * fifteen seconds. Flying was the reward and there was nothing to fly
     * around.
     *
     * Now there is a slalom. Stalactites of fire come down to row five and
     * stalagmites come up to row four, so at any point along the crossing
     * there is exactly one height that works and it is not the same height
     * twice running. Two jetpacks, because one tank does not do it, and the
     * second is past the halfway point — running out over the fire is the
     * punishment for dawdling in the first half.
     */
    name: "First Flight",
    theme: { frame: 'blue', platform: 'brown' },
    start: { x: 2, y: 8 },
    monsters: [
      { at: { x: 84, y: 3 }, kind: 'saucer', phase: 0.0 },
    ],
    rows: [
      "                          ^               ^               ^        T                                ",
      "                          ^               ^               ^       ######                            ",
      "                          ^               ^               ^                                         ",
      "                          ^               ^               ^                                         ",
      "                    3434          ^               ^                                      #####      ",
      "                     3634         ^               ^                       J                         ",
      "        J             6633        ^               ^                     #####                       ",
      "       #####            34        ^               ^                                            D    ",
      "     33 53             5          ^               ^                                                 ",
      "####################^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^########^^^^^^^^########################",
    ],
  },
  {
    name: "Armed",
    theme: { frame: 'brown', platform: 'red' },
    start: { x: 2, y: 8 },
    monsters: [
      { at: { x: 34, y: 8 }, kind: 'spider', phase: 0.0 },
      { at: { x: 52, y: 8 }, kind: 'spider', phase: 0.5 },
      { at: { x: 44, y: 4 }, kind: 'saucer', phase: 0.34 },
    ],
    path: { points: [{ x: 0, y: 0 }, { x: 4, y: 0 }], speed: 3.0 },
    rows: [
      "                                                                                                    ",
      "       3  3333     3           3     3  3333     3           3           3     3           3        ",
      "          ####           3333           ####           3333        3 T3              3333           ",
      "                33       ####                          ####        ######   33       ####           ",
      "               ####                              44 3        33            ####         66 3        ",
      "                     33       33                #####       ####  55             33    #####        ",
      "         G3         ####     #####  33                           #####          ####                ",
      "        #####                      ####    3333                                              D      ",
      "     33                 33                 #####                                                    ",
      "#################################################^^#################################################",
    ],
  },
  {
    name: "The Long Drop",
    theme: { frame: 'blue', platform: 'red' },
    start: { x: 2, y: 8 },
    monsters: [
      { at: { x: 45, y: 8 }, kind: 'orb', phase: 0.0 },
      { at: { x: 63, y: 8 }, kind: 'orb', phase: 0.33 },
      { at: { x: 72, y: 8 }, kind: 'spider', phase: 0.66 },
      { at: { x: 37, y: 5 }, kind: 'spider', phase: 0.51 },
    ],
    path: { points: [{ x: 0, y: 0 }, { x: 3, y: 0 }], speed: 3.2 },
    rows: [
      "                                                                                                    ",
      "    !     !    !       !   !   !   !         !       !         !    !     !           !       !     ",
      "       3           3 33  3           3                   3   3     3T 3  3     3 33  3              ",
      "          3333      ####    3333      3           ####            ######        ####                ",
      "          ####              #####       ####3    333    3                             6     3       ",
      "         G3     33                       333 ####  3####       44           33         #####        ",
      "        #####  ####            33              3     33       #####        ####          6 3        ",
      "                              ####                                                          D       ",
      "     33                                                                   55                        ",
      "#######################^^####^^####^^############~~######################^^#########################",
    ],
  },
  {
    name: "Up and Over",
    theme: { frame: 'green', platform: 'brown' },
    start: { x: 2, y: 8 },
    monsters: [
      { at: { x: 26, y: 8 }, kind: 'spider', phase: 0.0 },
      { at: { x: 58, y: 8 }, kind: 'orb', phase: 0.5 },
      { at: { x: 37, y: 6 }, kind: 'saucer', phase: 0.34 },
      { at: { x: 44, y: 3 }, kind: 'orb', phase: 0.68 },
    ],
    path: { points: [{ x: 0, y: 0 }, { x: 0, y: -3 }, { x: 3, y: -3 }, { x: 3, y: 0 }], speed: 3.4 },
    rows: [
      "                                                                                                    ",
      "       3     3     3     3     33    3     3     44 3  3     33    3 T3  3     3     3     33       ",
      "                33            ####              #####       ####   ######   33            ####      ",
      "      33       ####           33    33                                     ####         3663        ",
      "     ####            33      ##### ####       44 3                55             33     #####       ",
      "         33         ####                3333 #####               #####          ####                ",
      "        #####            33 3           ####           3333                          3333           ",
      "                        #####              3333        ####     55 3                 ####  D        ",
      "      33                                   #####               #####                                ",
      "#############################################^^######^^#############################################",
    ],
  },
  {
    name: "Deep Water",
    theme: { frame: 'blue', platform: 'purple' },
    start: { x: 2, y: 8 },
    monsters: [
      { at: { x: 30, y: 4 }, kind: 'saucer', phase: 0.0 },
      { at: { x: 55, y: 3 }, kind: 'saucer', phase: 0.5 },
      { at: { x: 37, y: 2 }, kind: 'saucer', phase: 0.34 },
      { at: { x: 44, y: 2 }, kind: 'orb', phase: 0.68 },
    ],
    path: { points: [{ x: 0, y: 0 }, { x: 5, y: 0 }, { x: 5, y: 3 }, { x: 0, y: 3 }], speed: 4.0 },
    rows: [
      "                                                                                                    ",
      "                                                                    T                               ",
      "                                                                  ######                            ",
      "                                                                                                    ",
      "                     553                                                 J              #####       ",
      "        J            6633                                              #####                        ",
      "       #####          6635                                                                          ",
      "                      3445                                                                    D     ",
      "     33    33          344                                    #####                                 ",
      "####################^^^^^^^^^^^^^^^^^^^^~~~~~~~~~~~~~~~~~~~~####^^^^^^^^^^^^########################",
    ],
  },
  {
    name: "Crossfire",
    theme: { frame: 'purple', platform: 'blue' },
    start: { x: 2, y: 8 },
    monsters: [
      { at: { x: 24, y: 6 }, kind: 'orb', phase: 0.0 },
      { at: { x: 48, y: 8 }, kind: 'spider', phase: 0.4 },
      { at: { x: 70, y: 8 }, kind: 'orb', phase: 0.7 },
      { at: { x: 37, y: 5 }, kind: 'spider', phase: 0.51 },
      { at: { x: 58, y: 6 }, kind: 'saucer', phase: 0.85 },
    ],
    path: { points: [{ x: 0, y: 0 }, { x: 4, y: 0 }], speed: 3.6 },
    rows: [
      "                                                                                                    ",
      "             3     3 33  3     3           3 !   3  !  3     3     3 T3  3                          ",
      "      33            ####            33                             ######      3####                ",
      "     ####                          ####                3333                      33     #####       ",
      "                            3333        3333       44  ####        3553              3  3663        ",
      "         G3                 #####       ####      #####      33    #####                            ",
      "        #####   33                                          ####            33              D       ",
      "               ####     33                 3443                55          ####                     ",
      "      33               #####               #####              #####                                 ",
      "#############################~~##################~~##############^^######^^#########################",
    ],
  },
  {
    /*
     * The last room, and the one that taught this file a lesson.
     *
     * The ceiling spike over the ledges at 28-32 and 35-39 used to hang at
     * column 34, which is squarely over the gap between them — and the
     * jetpack on the far ledge is the only way across the water that follows,
     * so that gap has to be jumped. Dave's jump is one height and one height
     * only: there is no tapping it short, so every jump puts his head in row
     * one. Holding right and jumping died every time, from every spot on the
     * ledge, at every moment. A nine-year-old reported it as impossible and
     * was right; `solve` reported it as fine and was also right, because
     * there was a route and it was *jump with nothing held, then press right
     * two frames later*.
     *
     * At column 36 the spike guards the landing instead of the crossing: sail
     * over from the far edge at full tilt and it has you, jump from the
     * middle of the near ledge and you drop under it. Two tiles of the five
     * work, which is a decision rather than a coin toss. `levels.test.ts` now
     * plays every level as somebody who commits to a jump, so this cannot
     * come back.
     */
    name: "Clyde's Own Room",
    theme: { frame: 'purple', platform: 'red' },
    start: { x: 2, y: 8 },
    monsters: [
      { at: { x: 23, y: 7 }, kind: 'spider', phase: 0.0 },
      { at: { x: 44, y: 6 }, kind: 'saucer', phase: 0.25 },
      { at: { x: 65, y: 8 }, kind: 'orb', phase: 0.5 },
      { at: { x: 86, y: 8 }, kind: 'spider', phase: 0.75 },
      { at: { x: 30, y: 7 }, kind: 'orb', phase: 0.68 },
      { at: { x: 37, y: 2 }, kind: 'spider', phase: 0.02 },
    ],
    path: { points: [{ x: 0, y: 0 }, { x: 3, y: 0 }, { x: 3, y: -2 }, { x: 0, y: -2 }], speed: 4.0 },
    rows: [
      "                                                                                                    ",
      "   !      !     !       !    !      !                          !     !      !         !      !      ",
      "                                                                     T                              ",
      "                                            66                     ######                           ",
      "                             33    J          6#####                                    #####       ",
      "         G                  #####  #####     55                                                     ",
      "        #####                                44                    #####                            ",
      "                        33                   44                                            D        ",
      "     33    33          #####                55                                                      ",
      "######################^^^^##^^^^##^^^^##~~~~~~~~~~~~~~~~~~~~####~~~~~~~~####^^^^####################",
    ],
  }
]

/** The level for a given number, counting from one, clamped to what exists. */
export function levelFor(number: number): Level {
  return LEVELS[Math.min(LEVELS.length, Math.max(1, number)) - 1]
}
