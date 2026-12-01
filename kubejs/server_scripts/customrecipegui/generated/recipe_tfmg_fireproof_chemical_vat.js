// [customrecipe] type=Shaped 3x3 | out=tfmg:fireproof_chemical_vat | in=tfmg:fireproof_bricks,gtceu:rubber_plate,gtceu:vacuum_tube,tfmg:steel_chemical_vat,tfmg:heavy_machinery_casing
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('tfmg:fireproof_chemical_vat', 1),
    [
      'ABA',
      'CDC',
      'AEA'
    ],
    {
      A: 'tfmg:fireproof_bricks',
      B: 'gtceu:rubber_plate',
      C: 'gtceu:vacuum_tube',
      D: 'tfmg:steel_chemical_vat',
      E: 'tfmg:heavy_machinery_casing'
    }
  )
})
