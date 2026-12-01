const SteamParallelMultiblockMachine = Java.loadClass(
  'com.gregtechceu.gtceu.common.machine.multiblock.steam.SteamParallelMultiblockMachine'
)
const SteamSpeedModifierFunction = Java.loadClass(
  'com.gregtechceu.gtceu.api.recipe.modifier.ModifierFunction'
)
const SteamParallelLogic = Java.loadClass(
  'com.gregtechceu.gtceu.api.recipe.modifier.ParallelLogic'
)
const SteamContentModifier = Java.loadClass(
  'com.gregtechceu.gtceu.api.recipe.content.ContentModifier'
)
const SteamRelativeDirection = Java.loadClass(
  'com.gregtechceu.gtceu.api.multiblock.util.RelativeDirection'
)

const STEAM_PARALLEL_DURATION_MULTIPLIER = 1.5
const TICKS_PER_SECOND = 20

function createSteamMachineParts() {
  return Predicates.abilities([PartAbility.STEAM])
    .setExactLimit(1)
    .setPreviewCount(1)
    .or(Predicates.abilities([
      PartAbility.STEAM_IMPORT_ITEMS,
      PartAbility.STEAM_EXPORT_ITEMS,
      PartAbility.IMPORT_ITEMS,
      PartAbility.EXPORT_ITEMS,
      PartAbility.IMPORT_FLUIDS,
      PartAbility.EXPORT_FLUIDS
    ]).setMaxGlobalLimited(8).setPreviewCount(1))
}

function createSteamRecipeModifier(durationSeconds) {
  return (machine, recipe) => {
    const targetDuration = durationSeconds * TICKS_PER_SECOND
    const baseDurationWithSteamPenalty = recipe.duration * STEAM_PARALLEL_DURATION_MULTIPLIER
    const parallelAmount = SteamParallelLogic.getParallelAmount(
      machine,
      recipe,
      machine.getMaxParallels()
    )
    const eut = recipe.getInputEUt().getTotalEU()
    const eutMultiplier = eut * 0.8888 * parallelAmount <= 32
      ? 0.8888 * parallelAmount
      : 32.0 / eut

    return SteamSpeedModifierFunction.builder()
      .inputModifier(SteamContentModifier.multiplier(parallelAmount))
      .outputModifier(SteamContentModifier.multiplier(parallelAmount))
      .durationMultiplier(STEAM_PARALLEL_DURATION_MULTIPLIER)
      .eutMultiplier(eutMultiplier)
      .parallels(parallelAmount)
      .build()
      .andThen(
        SteamSpeedModifierFunction.builder()
          .durationMultiplier(targetDuration / baseDurationWithSteamPenalty)
          .build()
      )
  }
}

GTCEuStartupEvents.registry('gtceu:machine', event => {
  const SteamGTMachineModels = Java.loadClass('com.gregtechceu.gtceu.common.data.models.GTMachineModels')
  const SteamGTCEu = Java.loadClass('com.gregtechceu.gtceu.GTCEu')

  event.create('large_steam_sifter', 'multiblock')
    .langValue('Büyük Buharlı Elek')
    .rotationState(RotationState.NON_Y_AXIS)
    .allowExtendedFacing(false)
    .recipeType('gtceu:sifter')
    .instanceFactory(info => new SteamParallelMultiblockMachine(info))
    .recipeModifier(createSteamRecipeModifier(220))
    .appearanceBlock(() => Block.getBlock('create:copper_casing'))
    .pattern(definition => {
      return FactoryBlockPattern.start(
        SteamRelativeDirection.FRONT,
        SteamRelativeDirection.UP,
        SteamRelativeDirection.RIGHT
      )
        .slice('a   a', 'bcccb', 'bbbbb', 'bbbbb', ' bbbd')
        .slice('     ', 'c   c', 'be eb', 'b e b', 'be eb')
        .slice('     ', 'c   c', 'b e b', 'be eb', 'b e b')
        .slice('     ', 'c   c', 'be eb', 'b e b', 'be eb')
        .slice('a   a', 'bcccb', 'bbfbb', 'bbbbb', ' bbb ')
        .where('a', Predicates.blocks('tfmg:copper_truss'))
        .where('b', Predicates.blocks('create:copper_casing').or(createSteamMachineParts()))
        .where('c', Predicates.blocks('tfmg:copper_frame'))
        .where('d', Predicates.any())
        .where('e', Predicates.blocks('tfmg:brass_frame'))
        .where('f', Predicates.controller(definition))
        .where(' ', Predicates.any())
        .build()
    })
    .model(
      SteamGTMachineModels.createWorkableCasingMachineModel(
        SteamGTCEu.id('block/copper_casing'),
        SteamGTCEu.id('block/machines/sifter/overlay')
      )
    )

  event.create('large_steam_mixer', 'multiblock')
    .langValue('Büyük Buharlı Karıştırıcı')
    .rotationState(RotationState.NON_Y_AXIS)
    .allowExtendedFacing(false)
    .recipeType('gtceu:mixer')
    .instanceFactory(info => new SteamParallelMultiblockMachine(info))
    .recipeModifier(createSteamRecipeModifier(160))
    .appearanceBlock(() => Block.getBlock('gtceu:industrial_steam_casing'))
    .pattern(definition => {
      return FactoryBlockPattern.start(
        SteamRelativeDirection.FRONT,
        SteamRelativeDirection.UP,
        SteamRelativeDirection.RIGHT
      )
        .slice(' aaa ', ' aaa ', '     ', 'b    ')
        .slice('aaaaa', 'a c a', '     ', '     ')
        .slice('aaaaa', 'acdca', 'e d f', 'eegf ')
        .slice('aaaaa', 'a c a', '     ', '     ')
        .slice(' aaab', ' aha ', '     ', '     ')
        .where('a', Predicates.blocks('gtceu:industrial_steam_casing').or(createSteamMachineParts()))
        .where('b', Predicates.any())
        .where('c', Predicates.blocks('tfmg:cast_iron_frame'))
        .where('d', Predicates.blocks('tfmg:lead_block'))
        .where('e', Predicates.blocks('tfmg:brass_frame'))
        .where('f', Predicates.blocks('gtceu:bronze_pipe_casing'))
        .where('g', Predicates.blocks('gtceu:bronze_gearbox'))
        .where('h', Predicates.controller(definition))
        .where(' ', Predicates.any())
        .build()
    })
    .model(
      SteamGTMachineModels.createWorkableCasingMachineModel(
        SteamGTCEu.id('block/casings/gcym/industrial_steam_casing'),
        SteamGTCEu.id('block/machines/mixer/overlay')
      )
    )

  event.create('large_steam_centrifuge', 'multiblock')
    .langValue('Büyük Buharlı Santrifüj')
    .rotationState(RotationState.NON_Y_AXIS)
    .allowExtendedFacing(false)
    .recipeType('gtceu:centrifuge')
    .instanceFactory(info => new SteamParallelMultiblockMachine(info))
    .recipeModifier(createSteamRecipeModifier(160))
    .appearanceBlock(() => Block.getBlock('gtceu:industrial_steam_casing'))
    .pattern(definition => {
      return FactoryBlockPattern.start(
        SteamRelativeDirection.FRONT,
        SteamRelativeDirection.UP,
        SteamRelativeDirection.RIGHT
      )
        .slice(' aaa ', ' aaa ', '     ', 'b    ')
        .slice('aaaaa', 'a c a', '     ', '     ')
        .slice('aaaaa', 'acdca', 'e d f', 'eegf ')
        .slice('aaaaa', 'a c a', '     ', '     ')
        .slice(' aaab', ' aha ', '     ', '     ')
        .where('a', Predicates.blocks('gtceu:industrial_steam_casing').or(createSteamMachineParts()))
        .where('b', Predicates.any())
        .where('c', Predicates.blocks('tfmg:cast_iron_frame'))
        .where('d', Predicates.blocks('tfmg:lead_block'))
        .where('e', Predicates.blocks('tfmg:brass_frame'))
        .where('f', Predicates.blocks('gtceu:bronze_pipe_casing'))
        .where('g', Predicates.blocks('gtceu:bronze_gearbox'))
        .where('h', Predicates.controller(definition))
        .where(' ', Predicates.any())
        .build()
    })
    .model(
      SteamGTMachineModels.createWorkableCasingMachineModel(
        SteamGTCEu.id('block/casings/gcym/industrial_steam_casing'),
        SteamGTCEu.id('block/machines/centrifuge/overlay')
      )
    )

  event.create('multi_steam_alloy_smelter', 'multiblock')
    .langValue('Çoklu Buharlı Alaşım Eritici')
    .rotationState(RotationState.NON_Y_AXIS)
    .allowExtendedFacing(false)
    .recipeType('gtceu:alloy_smelter')
    .instanceFactory(info => new SteamParallelMultiblockMachine(info))
    .recipeModifier(createSteamRecipeModifier(240))
    .appearanceBlock(() => Block.getBlock('gtceu:steam_machine_casing'))
    .pattern(definition => {
      return FactoryBlockPattern.start(
        SteamRelativeDirection.FRONT,
        SteamRelativeDirection.UP,
        SteamRelativeDirection.RIGHT
      )
        .slice(' a bbb a ', ' c ccc c ', ' c ccc c ', 'd   c    ')
        .slice('aeabbbaea', 'c f  cf c', 'c cc cc c', '   c c   ')
        .slice(' a bbb ad', ' c cgc c ', ' c ccc c ', '    c    ')
        .where('a', Predicates.blocks('gtceu:bronze_firebox_casing'))
        .where('b', Predicates.blocks('gtceu:steel_brick_casing'))
        .where('c', Predicates.blocks('gtceu:steam_machine_casing').or(createSteamMachineParts()))
        .where('d', Predicates.any())
        .where('e', Predicates.blocks('gtceu:steel_machine_casing'))
        .where('f', Predicates.blocks('gtceu:steel_pipe_casing'))
        .where('g', Predicates.controller(definition))
        .where(' ', Predicates.any())
        .build()
    })
    .model(
      SteamGTMachineModels.createWorkableCasingMachineModel(
        SteamGTCEu.id('block/casings/solid/machine_casing_bronze_plated_bricks'),
        SteamGTCEu.id('block/machines/alloy_smelter/overlay')
      )
    )
})
