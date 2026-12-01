// [customrecipe] type=Shaped 3x3 | out=tfmg:blast_furnace_reinforcement x4 | in=gtceu:steel_ingot,gtceu:invar_plate,tfmg:fireproof_bricks
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('tfmg:blast_furnace_reinforcement', 4),
    [
      'ABC',
      'ABC',
      'ABC'
    ],
    {
      A: 'gtceu:steel_ingot',
      B: 'gtceu:invar_plate',
      C: 'tfmg:fireproof_bricks'
    }
  )
})
