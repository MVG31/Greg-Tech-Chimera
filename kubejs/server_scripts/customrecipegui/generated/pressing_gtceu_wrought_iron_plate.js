// [customrecipe] type=Pressing | out=gtceu:wrought_iron_plate | in=gtceu:wrought_iron_ingot
ServerEvents.recipes(event => {
  event.recipes.create.pressing(
    ['gtceu:wrought_iron_plate'],
    'gtceu:wrought_iron_ingot'
  )
})
