// [customrecipe] type=Pressing | out=kubejs:asbestos_foil | in=kubejs:asbestos_plate
ServerEvents.recipes(event => {
  event.recipes.create.pressing(
    ['kubejs:asbestos_foil'],
    'kubejs:asbestos_plate'
  )
})
