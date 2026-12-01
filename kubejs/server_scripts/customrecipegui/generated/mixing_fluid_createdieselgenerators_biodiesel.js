// [customrecipe] type=Mixing | out=Fluid(createdieselgenerators:biodiesel,6000) | in=Fluid(gtceu:fish_oil,6000),Fluid(createdieselgenerators:ethanol,1000),gtceu:tiny_sodium_hydroxide_dust | heat=heated
ServerEvents.recipes(event => {
  event.recipes.create.mixing(
    [
      Fluid.of('createdieselgenerators:biodiesel', 6000)
    ],
    [
      Fluid.of('gtceu:fish_oil', 6000),
      Fluid.of('createdieselgenerators:ethanol', 1000),
      'gtceu:tiny_sodium_hydroxide_dust'
    ]
  ).heated()
})
