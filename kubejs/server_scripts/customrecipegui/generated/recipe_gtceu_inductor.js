// [customrecipe] type=Shaped 3x3 | out=gtceu:inductor | in=gtceu:fine_copper_wire,gtceu:steel_ring,minecraft:paper,gtceu:copper_single_wire
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:inductor', 1),
    [
      'ABA',
      'ACA',
      'DBD'
    ],
    {
      A: 'gtceu:fine_copper_wire',
      B: 'gtceu:steel_ring',
      C: 'minecraft:paper',
      D: 'gtceu:copper_single_wire'
    }
  )
})
