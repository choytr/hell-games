import { test, describe } from "node:test"
import assert from "node:assert/strict"
import {
  RPS_CHOICES,
  determineRPSOutcome,
  getRandomRPSChoice,
  isRPSChoice,
  type RPSChoice,
  type RPSOutcome,
} from "../index.js"

describe("determineRPSOutcome", () => {
  const cases: [RPSChoice, RPSChoice, RPSOutcome][] = [
    ["rock", "rock", "draw"],
    ["rock", "paper", "player2"],
    ["rock", "scissors", "player1"],
    ["paper", "rock", "player1"],
    ["paper", "paper", "draw"],
    ["paper", "scissors", "player2"],
    ["scissors", "rock", "player2"],
    ["scissors", "paper", "player1"],
    ["scissors", "scissors", "draw"],
  ]

  for (const [player1, player2, expected] of cases) {
    test(`${player1} vs ${player2} is ${expected}`, () => {
      assert.equal(determineRPSOutcome(player1, player2), expected)
    })
  }

  test("swapping the players swaps the winner", () => {
    for (const a of RPS_CHOICES) {
      for (const b of RPS_CHOICES) {
        const forward = determineRPSOutcome(a, b)
        const reversed = determineRPSOutcome(b, a)
        const expected =
          forward === "draw" ? "draw" : forward === "player1" ? "player2" : "player1"
        assert.equal(reversed, expected, `${a} vs ${b}`)
      }
    }
  })
})

describe("isRPSChoice", () => {
  for (const choice of RPS_CHOICES) {
    test(`accepts ${choice}`, () => {
      assert.equal(isRPSChoice(choice), true)
    })
  }

  const rejected: [string, unknown][] = [
    ["an unknown move", "lizard"],
    ["an empty string", ""],
    ["different casing", "Rock"],
    ["a number", 123],
    ["null", null],
    ["undefined", undefined],
    ["an object", {}],
    ["an array of choices", ["rock"]],
  ]

  for (const [label, value] of rejected) {
    test(`rejects ${label}`, () => {
      assert.equal(isRPSChoice(value), false)
    })
  }
})

describe("getRandomRPSChoice", () => {
  test("only ever returns a valid choice", () => {
    for (let i = 0; i < 1000; i++) {
      assert.ok(isRPSChoice(getRandomRPSChoice()))
    }
  })

  test("can return every choice", () => {
    // Over 1000 draws, missing any choice has probability ~3*(2/3)^1000, so this
    // is deterministic in practice without asserting a specific distribution.
    const seen = new Set<RPSChoice>()
    for (let i = 0; i < 1000; i++) seen.add(getRandomRPSChoice())
    assert.deepEqual([...seen].sort(), [...RPS_CHOICES].sort())
  })
})
