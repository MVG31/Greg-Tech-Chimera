// [customrecipe] type=Shaped 3x3 | out=createcasing:brass_press | in=create:shaft,create:brass_casing,gtceu:double_black_bronze_plate
ServerEvents.recipes(event => {
  if (Item.exists('createcasing:brass_press')) {
    event.shaped(
      Item.of('createcasing:brass_press', 1),
      [
        ' A ',
        ' B ',
        ' C '
      ],
      {
        A: 'create:shaft',
        B: 'create:brass_casing',
        C: 'gtceu:double_black_bronze_plate'
      }
    )
  }
})
