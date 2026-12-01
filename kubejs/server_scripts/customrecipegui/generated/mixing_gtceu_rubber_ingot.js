// [customrecipe] type=Mixing | out=9x gtceu:rubber_ingot | in=gtceu:raw_rubber_dust,gtceu:sulfur_dust | heat=heated
ServerEvents.recipes(event => {
  event.recipes.create.mixing(
    [
      '9x gtceu:rubber_ingot'
    ],
    [
      'gtceu:raw_rubber_dust',
      'gtceu:raw_rubber_dust',
      'gtceu:raw_rubber_dust',
      'gtceu:raw_rubber_dust',
      'gtceu:raw_rubber_dust',
      'gtceu:raw_rubber_dust',
      'gtceu:raw_rubber_dust',
      'gtceu:raw_rubber_dust',
      'gtceu:raw_rubber_dust',
      'gtceu:sulfur_dust'
    ]
  ).heated()
})
