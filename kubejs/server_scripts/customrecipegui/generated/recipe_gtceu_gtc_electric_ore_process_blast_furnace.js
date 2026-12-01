// [customrecipe] type=Shaped 3x3 | out=gtceu:gtc_electric_ore_process_blast_furnace | in=gtceu:basic_electronic_circuit,gtceu:primitive_blast_furnace,gtceu:firebricks,tfmg:heavy_machinery_casing,gtceu:steel_firebox_casing,gtceu:nickel_double_wire
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:gtc_electric_ore_process_blast_furnace', 1),
    [
      'ABA',
      'CDC',
      'EFE'
    ],
    {
      A: 'gtceu:basic_electronic_circuit',
      B: 'gtceu:primitive_blast_furnace',
      C: 'gtceu:firebricks',
      D: 'tfmg:heavy_machinery_casing',
      E: 'gtceu:steel_firebox_casing',
      F: 'gtceu:nickel_double_wire'
    }
  )
})
