// [customrecipe] type=Shaped 3x3 | out=gtceu:hv_arc_furnace | in=gtceu:copper_quadruple_cable,gtceu:graphite_dust,gtceu:good_electronic_circuit,gtceu:hv_machine_hull,gtceu:stainless_steel_plate
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:hv_arc_furnace', 1),
    [
      'ABA',
      'CDC',
      'EEE'
    ],
    {
      A: 'gtceu:copper_quadruple_cable',
      B: 'gtceu:graphite_dust',
      C: 'gtceu:good_electronic_circuit',
      D: 'gtceu:hv_machine_hull',
      E: 'gtceu:stainless_steel_plate'
    }
  )
})
