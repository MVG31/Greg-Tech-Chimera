// [customrecipe] type=Shaped 3x3 | out=gtceu:hv_assembler | in=gtceu:hv_robot_arm,gtceu:good_electronic_circuit,gtceu:hv_conveyor_module,gtceu:hv_machine_hull,gtceu:copper_single_cable
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('gtceu:hv_assembler', 1),
    [
      'ABA',
      'CDC',
      'EBE'
    ],
    {
      A: 'gtceu:hv_robot_arm',
      B: 'gtceu:good_electronic_circuit',
      C: 'gtceu:hv_conveyor_module',
      D: 'gtceu:hv_machine_hull',
      E: 'gtceu:copper_single_cable'
    }
  )
})
