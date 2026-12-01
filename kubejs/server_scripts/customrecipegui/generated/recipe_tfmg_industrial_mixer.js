// [customrecipe] type=Shaped 3x3 | out=tfmg:industrial_mixer | in=gtceu:wrought_iron_screw,create:shaft,create:cogwheel,tfmg:cast_iron_block,copycats:copycat_large_cogwheel
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('tfmg:industrial_mixer', 1),
    [
      'ABA',
      'CDC',
      'AEA'
    ],
    {
      A: 'gtceu:wrought_iron_screw',
      B: 'create:shaft',
      C: 'create:cogwheel',
      D: 'tfmg:cast_iron_block',
      E: 'copycats:copycat_large_cogwheel'
    }
  )
})
