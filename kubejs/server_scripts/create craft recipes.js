ServerEvents.recipes(event => {
  event.remove({ output: 'create:cogwheel' })
  event.remove({ output: 'create:large_cogwheel' })
  event.remove({ output: 'create:windmill_bearing' })
  event.remove({ output: 'create:sail_frame' })
  event.remove({ output: 'create:white_sail' })

  event.shapeless('create:cogwheel', [
    'create:shaft',
    'gtceu:wood_gear'
  ]).id('gtchimera:cogwheel')

  event.shapeless('create:large_cogwheel', [
    'create:cogwheel',
    'gtceu:wood_gear'
  ]).id('gtchimera:large_cogwheel_from_cogwheel')

  event.shapeless('create:large_cogwheel', [
    'create:shaft',
    'gtceu:wood_gear',
    'gtceu:wood_gear'
  ]).id('gtchimera:large_cogwheel_from_shaft')

  event.shapeless('create:super_glue', [
    '#c:plates/iron',
    'gtceu:sticky_resin',
    'gtceu:sticky_resin',
    'minecraft:iron_nugget'
  ]).id('gtchimera:super_glue')

  event.shaped('create:windmill_bearing', [
    'CRC',
    'PSP',
    'CSC'
  ], {
    P: 'gtceu:wrought_iron_plate',
    R: 'gtceu:sticky_resin',
    S: 'create:shaft',
    C: 'gtceu:treated_wood_planks'
  }).id('gtchimera:windmill_bearing')

  event.shaped(Item.of('create:sail_frame', 4), [
    ' P ',
    'RSR',
    ' P '
  ], {
    P: 'minecraft:stick',
    R: 'gtceu:long_wood_rod',
    S: 'gtceu:wood_bolt'
  }).id('gtchimera:sail_frame')

  event.shaped(Item.of('create:white_sail', 8), [
    'SSS',
    'SWS',
    'SSS'
  ], {
    W: '#minecraft:wool',
    S: 'create:sail_frame'
  }).id('gtchimera:white_sail')
})

ServerEvents.recipes(event => {

  event.remove({ output: 'create:crushing_wheel' })

  event.recipes.create.mechanical_crafting('2x create:crushing_wheel', [
    ' ASA ',
    'ASPSA',
    'SPFPS',
    'ASPSA',
    ' ASA '
  ], {
    A: 'gtceu:wrought_iron_plate',
    P: 'gtceu:treated_wood_planks',
    S: 'gtceu:double_wrought_iron_plate',
    F: 'gtceu:long_wrought_iron_rod'
  }).id('gtchimera:crushing_wheel')
})