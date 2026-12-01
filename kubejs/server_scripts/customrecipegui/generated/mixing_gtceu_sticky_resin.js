// [customrecipe] type=Mixing | out=3x gtceu:sticky_resin | in=Fluid(rubberworks:resin,500),gtceu:charcoal_dust | heat=heated
ServerEvents.recipes(event => {
  event.recipes.create.mixing(
    [
      '3x gtceu:sticky_resin'
    ],
    [
      Fluid.of('rubberworks:resin', 500),
      'gtceu:charcoal_dust'
    ]
  ).heated()
})
