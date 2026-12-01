// [customrecipe] type=Shaped 3x3 | out=create:deployer | in=create:electron_tube,gtceu:ulv_machine_hull,create:brass_hand
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('create:deployer', 1),
    [
      ' A ',
      ' B ',
      ' C '
    ],
    {
      A: 'create:electron_tube',
      B: 'gtceu:ulv_machine_hull',
      C: 'create:brass_hand'
    }
  )
})
