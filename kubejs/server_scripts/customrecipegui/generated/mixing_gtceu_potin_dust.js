// [customrecipe] type=Mixing | out=9x gtceu:potin_dust | in=gtceu:copper_dust,gtceu:tin_dust,gtceu:lead_dust | heat=heated
ServerEvents.recipes(event => {
  event.recipes.create.mixing(
    [
      '9x gtceu:potin_dust'
    ],
    [
      'gtceu:copper_dust',
      'gtceu:copper_dust',
      'gtceu:copper_dust',
      'gtceu:copper_dust',
      'gtceu:copper_dust',
      'gtceu:copper_dust',
      'gtceu:tin_dust',
      'gtceu:tin_dust',
      'gtceu:lead_dust'
    ]
  ).heated()
})
