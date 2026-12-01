// [customrecipe] type=Mixing | out=4x gtceu:bronze_dust | in=gtceu:copper_dust,gtceu:tin_dust | heat=heated
ServerEvents.recipes(event => {
  event.recipes.create.mixing(
    [
      '4x gtceu:bronze_dust'
    ],
    [
      'gtceu:copper_dust',
      'gtceu:copper_dust',
      'gtceu:copper_dust',
      'gtceu:tin_dust'
    ]
  ).heated()
})
