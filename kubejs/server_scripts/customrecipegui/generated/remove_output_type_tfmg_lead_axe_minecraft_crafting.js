// [customrecipe] type=Remove | out=tfmg:lead_axe | in=minecraft:crafting | heat=output+type
ServerEvents.recipes(event => {
  event.remove({ output: 'tfmg:lead_axe', type: 'minecraft:crafting' })
})
