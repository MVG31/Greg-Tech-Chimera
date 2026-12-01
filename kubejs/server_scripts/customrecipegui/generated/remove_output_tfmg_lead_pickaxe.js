// [customrecipe] type=Remove | out=tfmg:lead_pickaxe | heat=output
ServerEvents.recipes(event => {
  event.remove({ output: 'tfmg:lead_pickaxe' })
})
