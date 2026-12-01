// [customrecipe] type=Mixing | out=kubejs:asbestos_mud | in=Fluid(minecraft:water,250),minecraft:sugar,gtceu:asbestos_dust | heat=heated
ServerEvents.recipes(event => {
  event.recipes.create.mixing(
    [
      'kubejs:asbestos_mud'
    ],
    [
      Fluid.of('minecraft:water', 250),
      'minecraft:sugar',
      'gtceu:asbestos_dust'
    ]
  ).heated()
})
