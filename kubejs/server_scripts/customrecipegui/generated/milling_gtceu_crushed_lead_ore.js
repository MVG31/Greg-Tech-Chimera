// [customrecipe] type=Milling | out=2x gtceu:crushed_lead_ore | in=tfmg:raw_lead
ServerEvents.recipes(event => {
  event.recipes.create.milling(
    [
      Item.of('gtceu:crushed_lead_ore', 2)
    ],
    'tfmg:raw_lead'
  )
})
