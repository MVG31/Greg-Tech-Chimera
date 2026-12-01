// [customrecipe] type=Remove | out=tfmg:lead_shovel | heat=output
ServerEvents.recipes(event => {
  event.remove({ output: 'tfmg:lead_shovel' })
})
