GTCEuStartupEvents.registry('minecraft:recipe_type', event => {
  event.create('gtceu:primitive_greenhouse2', 'gtceu:machine')
    .setMaxIOSize(4, 4, 1, 0)
})

GTCEuStartupEvents.registry('gtceu:machine', event => {
  const $List = Java.loadClass('java.util.List')
  const $Vector3f = Java.loadClass('org.joml.Vector3f')
  const $GTMachineModels = Java.loadClass('com.gregtechceu.gtceu.common.data.models.GTMachineModels')
  const $DynamicRenderHelper = Java.loadClass('com.gregtechceu.gtceu.client.renderer.machine.DynamicRenderHelper')
  const $GTCEu = Java.loadClass('com.gregtechceu.gtceu.GTCEu')
  const $GrowthMode = Java.loadClass('com.gregtechceu.gtceu.client.renderer.machine.impl.GrowingPlantRender$GrowthMode')
  const $Blocks = Java.loadClass('net.minecraft.world.level.block.Blocks')

  event.create('primitive_greenhouse2', 'multiblock')
    .langValue('Primitive Greenhouse')
    .rotationState(RotationState.NON_Y_AXIS)
    .recipeType('primitive_greenhouse2')
    .appearanceBlock(() => Block.getBlock('create:brass_casing'))
    .pattern(definition => {
      const itemIO = Predicates.abilities([
        PartAbility.IMPORT_ITEMS,
        PartAbility.EXPORT_ITEMS,
        PartAbility.IMPORT_FLUIDS,
        PartAbility.EXPORT_FLUIDS,
        PartAbility.STEAM_IMPORT_ITEMS,
        PartAbility.STEAM_EXPORT_ITEMS
      ]).setMaxGlobalLimited(8)

      return FactoryBlockPattern.start()
        .slice('aaaasaaaa', 'a       a', 'a       a', 'b       b', 'bcccccccb', '         ')
        .slice('aeeeeeeea', ' fgggggf ', '         ', '         ', '         ', 'bcccccccb')
        .slice('aeeeeeeea', ' ghhhhhg ', '         ', '         ', '         ', 'ciiiiiiic')
        .slice('aeeeeeeea', ' ghjjjhg ', '         ', '         ', '         ', 'akkkkkkka')
        .slice('aeeeeeeea', ' ghhhhhg ', '         ', '         ', '         ', 'ciiiiiiic')
        .slice('aeeeeeeea', ' fgggggf ', '         ', '         ', '         ', 'bcccccccb')
        .slice('aaaaaaaaa', 'a       a', 'a       a', 'b       b', 'bcccccccb', '         ')
        .where('a', Predicates.blocks('create:brass_casing').or(itemIO))
        .where('b', Predicates.blocks('tfmg:copper_frame'))
        .where('c', Predicates.blocks('gtceu:treated_wood_frame'))
        .where('e', Predicates.blocks('gtceu:treated_wood_planks'))
        .where('f', Predicates.blocks('minecraft:composter'))
        .where('g', Predicates.blocks('gtceu:treated_wood_slab'))
        .where('h', Predicates.blocks('minecraft:farmland'))
        .where('i', Predicates.blocks('tfmg:lead_frame'))
        .where('j', Predicates.blocks('minecraft:water'))
        .where('k', Predicates.blocks('gtceu:wood_frame'))
        .where('s', Predicates.controller(definition))
        .where(' ', Predicates.any())
        .build()
    })
    // modelProperty YOK — MultiblockMachineBuilderJS desteklemiyor
    .model(
      $GTMachineModels.createWorkableCasingMachineModel(
        $GTCEu.id('block/casings/solid/machine_casing_bronze_plated_bricks'),
        $GTCEu.id('block/machines/ore_washer')
      )['andThen(java.util.function.Consumer)'](b => {
        b.addDynamicRenderer(() =>
          $DynamicRenderHelper['makeGrowingPlantRender(net.minecraft.world.level.block.Block,com.gregtechceu.gtceu.client.renderer.machine.impl.GrowingPlantRender$GrowthMode,java.util.List)'](
            $Blocks.WHEAT,       // TODO: istediğin bitkiyi buraya koy (örnek: Blocks.WHEAT)
            $GrowthMode.AGE_7,   // wheat 0-7 arası age state'e sahip, ona göre AGE_7 seçtim
            $List.of(
              new $Vector3f(-2, 1, 2),
              new $Vector3f(-1, 1, 2),
              new $Vector3f(0, 1, 2),
              new $Vector3f(1, 1, 2),
              new $Vector3f(2, 1, 2),
              
              new $Vector3f(-2, 1, 3),
              new $Vector3f(-1, 1, 3),
              new $Vector3f(1, 1, 3),
              new $Vector3f(2, 1, 3),
              new $Vector3f(-2, 1, 4),
              new $Vector3f(-1, 1, 4),
              new $Vector3f(0, 1, 4),
              new $Vector3f(1, 1, 4),
              new $Vector3f(2, 1, 4)
            )
          )
        )
      })
    )
})
