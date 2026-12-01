// [customrecipe] type=Remove | out=gtceu:mv_combustion | in=minecraft:crafting | heat=output+type
ServerEvents.recipes(event => {
  event.remove({ output: 'gtceu:mv_combustion', type: 'minecraft:crafting' })
})
