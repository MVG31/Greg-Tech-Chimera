// [customrecipe] type=Shaped 3x3 | out=gtceu:pit_kiln_foundry | in=minecraft:mud_bricks,gtceu:double_copper_plate,gtceu:primitive_furnace
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:pit_kiln_foundry', 1),
    [
      'ABA',
      'BCB',
      'ABA'
    ],
    {
      A: 'minecraft:mud_bricks',
      B: 'gtceu:double_copper_plate',
      C: 'gtceu:primitive_furnace'
    }
  )
})
