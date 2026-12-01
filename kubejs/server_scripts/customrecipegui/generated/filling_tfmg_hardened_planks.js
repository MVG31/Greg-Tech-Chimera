// [customrecipe] type=Filling | out=tfmg:hardened_planks | in=#minecraft:planks+gtceu:creosote
ServerEvents.recipes(event => {
  event.recipes.create.filling(
    'tfmg:hardened_planks',
    [Ingredient.of('#minecraft:planks'), Fluid.of('gtceu:creosote', 250)]
  )
})
