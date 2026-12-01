// [customrecipe] type=Remove | out=gtceu:lv_combustion | in=minecraft:crafting | heat=output+type
ServerEvents.recipes(event => {
  event.remove({ output: 'gtceu:lv_combustion', type: 'minecraft:crafting' })
})
