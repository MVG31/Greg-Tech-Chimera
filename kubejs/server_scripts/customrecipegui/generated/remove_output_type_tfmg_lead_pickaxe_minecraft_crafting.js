// [customrecipe] type=Remove | out=tfmg:lead_pickaxe | in=minecraft:crafting | heat=output+type
ServerEvents.recipes(event => {
  event.remove({ output: 'tfmg:lead_pickaxe', type: 'minecraft:crafting' })
})
