/-!
# Chapter 1: The Real Numbers — Axioms

Built entirely from scratch: no `Mathlib` dependency. Every operation
(`add`, `mul`, `neg`, `inv`, `le`) and every axiom is a field of the
`RealAxioms` class below, written out by hand.

Any two real numbers $x, y$ have a sum x+y and a product x * y,
which are also real numbers (i.e. + : RxR -> R and * : R x R -> R).
In addition, + and * have the following properties:
-/

class RealAxioms (R : Type) where
  add  : R → R → R
  mul  : R → R → R
  neg  : R → R
  inv  : R → R
  zero : R
  one  : R
  le   : R → R → Prop

  -- A2. Commutativity of addition
  add_comm : ∀ a b : R, add a b = add b a
  -- A3. Associativity of addition
  add_assoc : ∀ a b c : R, add (add a b) c = add a (add b c)
  -- A4. Additive identity
  add_zero : ∀ a : R, add a zero = a
  -- A5. Additive inverse
  add_neg : ∀ a : R, add a (neg a) = zero

  -- M2. Commutativity of multiplication
  mul_comm : ∀ a b : R, mul a b = mul b a
  -- M3. Associativity of multiplication
  mul_assoc : ∀ a b c : R, mul (mul a b) c = mul a (mul b c)
  -- M4. Multiplicative identity
  mul_one : ∀ a : R, mul a one = a
  -- M5. Multiplicative inverse (nonzero elements only)
  mul_inv : ∀ a : R, a ≠ zero → mul a (inv a) = one

  -- DL. Distributive law, tying + and × together
  distrib : ∀ a b c : R, mul a (add b c) = add (mul a b) (mul a c)

  -- Nontriviality: rules out the degenerate one-element field
  zero_ne_one : zero ≠ one

  -- O1–O2. Totality / antisymmetry of order
  le_refl     : ∀ a : R, le a a
  le_trans    : ∀ a b c : R, le a b → le b c → le a c
  le_antisymm : ∀ a b : R, le a b → le b a → a = b
  le_total    : ∀ a b : R, le a b ∨ le b a
  -- O3. Order is compatible with addition
  add_le_add_left : ∀ a b : R, le a b → ∀ c : R, le (add c a) (add c b)
  -- O4. Order is compatible with multiplication (nonneg × nonneg ≥ 0)
  mul_nonneg : ∀ a b : R, le zero a → le zero b → le zero (mul a b)

/-!
## Notation

`+`, `*`, `-` (unary), `≤`, `0`, `1` are wired up as *instances* of
Lean's own core `Add`/`Mul`/`Neg`/`LE`/`OfNat` classes — still zero
`Mathlib`, these are core Lean 4 classes used by every Lean program.
`⁻¹` has no core-Lean class to hook into (that's a `Mathlib` addition),
so it gets a direct notation macro instead.
-/

instance [RealAxioms R] : Add R := ⟨RealAxioms.add⟩
instance [RealAxioms R] : Mul R := ⟨RealAxioms.mul⟩
instance [RealAxioms R] : Neg R := ⟨RealAxioms.neg⟩
instance [RealAxioms R] : LE R  := ⟨RealAxioms.le⟩
instance [RealAxioms R] : OfNat R 0 := ⟨RealAxioms.zero⟩
instance [RealAxioms R] : OfNat R 1 := ⟨RealAxioms.one⟩

notation:max a "⁻¹" => RealAxioms.inv a

/-!
## Consequences

Working in a fresh namespace (not `RealAxioms`) so these can be named
`add_comm`, `mul_one`, etc. without clashing with the class fields of
the same name. Each wrapper theorem restates a raw axiom in ordinary
`+ * - ≤ 0 1` notation, so `rw` downstream matches directly instead of
needing to see through the instance layers.
-/

namespace Real

variable {R : Type} [RealAxioms R]

theorem add_comm (a b : R) : a + b = b + a := RealAxioms.add_comm a b
theorem add_assoc (a b c : R) : a + b + c = a + (b + c) := RealAxioms.add_assoc a b c
theorem add_zero (a : R) : a + 0 = a := RealAxioms.add_zero a
theorem add_neg (a : R) : a + -a = 0 := RealAxioms.add_neg a
theorem mul_comm (a b : R) : a * b = b * a := RealAxioms.mul_comm a b
theorem mul_assoc (a b c : R) : a * b * c = a * (b * c) := RealAxioms.mul_assoc a b c
theorem mul_one (a : R) : a * 1 = a := RealAxioms.mul_one a
theorem mul_inv {a : R} (ha : a ≠ 0) : a * a⁻¹ = 1 := RealAxioms.mul_inv a ha
theorem distrib (a b c : R) : a * (b + c) = a * b + a * c := RealAxioms.distrib a b c

/-! ## Warm-up: uniqueness of the additive identity -/

theorem zero_unique {z : R} (h : ∀ a : R, a + z = a) : z = 0 := by
  have h1 : (0 : R) + z = 0 := h 0
  have h2 : (0 : R) + z = z := by rw [add_comm]; exact add_zero z
  rw [← h2, h1]

/-! ## Supporting lemmas

These aren't the target results — they're the scaffolding you always
need before `x·0 = 0` stops being "obvious" and becomes provable.
-/

/-- `0 + a = a` — the mirror image of `add_zero`, via commutativity. -/
theorem zero_add (a : R) : 0 + a = a := by
  rw [add_comm]; exact add_zero a

/-- `-a + a = 0` — the mirror image of `add_neg`. -/
theorem neg_add (a : R) : -a + a = 0 := by
  rw [add_comm]; exact add_neg a

/-- Cancellation on the left: `a + b = a + c → b = c`. -/
theorem add_left_cancel {a b c : R} (h : a + b = a + c) : b = c := by
  have h1 : -a + (a + b) = -a + (a + c) := by rw [h] -- Establish fact H1, that -a + (a+b) = -a + (a+c), done by applying the hypothesis on -a + (a+b)
  rw [<-add_assoc,<-add_assoc, neg_add, zero_add, zero_add] at h1 -- apply the axioms one by one on H1
  exact h1 -- H1 should match our goal exactly, so conclude

/-- `1 * a = a` — the mirror image of `mul_one`. -/
theorem one_mul (a : R) : 1 * a = a := by
  rw [mul_comm]; exact mul_one a

/-- `a⁻¹ * a = 1` for `a ≠ 0` — the mirror image of `mul_inv`. -/
theorem inv_mul_cancel {a : R} (ha : a ≠ 0) : a⁻¹ * a = 1 := by
  rw [mul_comm]; exact mul_inv ha

/-! ## Example 1: `a * 0 = 0`

The key trick: `a*0 + a*0 = a*(0+0) = a*0 = a*0 + 0`, then cancel.
-/

theorem mul_zero (a : R) : a * 0 = 0 := by
  have h1 : a * 0 + a * 0 = a * (0 + 0) := (distrib a 0 0).symm -- first block in the notes
  rw [zero_add] at h1
  have h2 : a * 0 + a * 0 = a * 0 + 0 := by rw [h1, add_zero]
  exact add_left_cancel h2

-- alias it to the numbering
theorem example_1_1 (a : R) : a * 0 = 0 := by
  exact mul_zero a

/-- Mirror image: `0 * a = 0`. -/
theorem zero_mul (a : R) : 0 * a = 0 := by
  rw [mul_comm]; exact mul_zero a

/-! ## Example 2: `a * b = 0 ↔ a = 0 ∨ b = 0`

The (⇐) direction is immediate from `mul_zero`/`zero_mul`. The (⇒)
direction is the interesting one: if `a ≠ 0`, multiply both sides by
`a⁻¹` to isolate `b`. Note this genuinely needs the field structure
(specifically M5, inverses) — it's false in a general ring like ℤ×ℤ.
-/

theorem mul_eq_zero_iff {a b : R} : a * b = 0 ↔ a = 0 ∨ b = 0 := by
  constructor -- split the iff into two ifs
  · intro h -- start forward direction, with h as the hypothesis with respect to that
    cases Classical.em (a = 0) with -- Classical.em (a = 0) means go by case of a=0 or a!=0
    | inl ha => exact Or.inl ha -- ha is the assumption that a=0. that matches the goal so done
    | inr ha => -- ha is the assumption that a!=0.
      apply Or.inr -- the goal can only be proved if b=0, so change the goal to that
      have h1 : a⁻¹ * (a * b) = a⁻¹ * 0 := by rw [h]
      rw [← mul_assoc, inv_mul_cancel ha, one_mul, mul_zero] at h1
      exact h1
  · intro h
    cases h with
    | inl ha => rw [ha, zero_mul] -- axiom M1
    | inr hb => rw [hb, example_1_1] -- example 1.1

theorem example_1_2 {a b : R} : a * b = 0 ↔ a = 0 ∨ b = 0 := by
  exact mul_eq_zero_iff

end Real
