// [customrecipe] type=Shaped 3x3 | out=gtceu:wood_gear | in=minecraft:stick,#minecraft:planks,#c:tools/saw
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:wood_gear', 1),
    [
      'ABA',
      'BCB',
      'ABA'
    ],
    {
      A: 'minecraft:stick',
      B: '#minecraft:planks',
      C: '#c:tools/saw'
    }
  )
})
