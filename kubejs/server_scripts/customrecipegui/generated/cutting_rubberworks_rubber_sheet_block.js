// [customrecipe] type=Cutting | out=rubberworks:rubber_sheet_block | in=rubberworks:rubber_block
ServerEvents.recipes(event => {
  event.recipes.create.cutting(
    'rubberworks:rubber_sheet_block',
    'rubberworks:rubber_block'
  )
})
