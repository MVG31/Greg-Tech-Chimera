// [customrecipe] type=Remove | out=tfmg:lead_ingot | in=minecraft:blasting | heat=output+type
ServerEvents.recipes(event => {
  event.remove({ output: 'tfmg:lead_ingot', type: 'minecraft:blasting' })
})
