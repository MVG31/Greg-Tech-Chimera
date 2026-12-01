// [customrecipe] type=Remove | out=tfmg:lead_axe | heat=output
ServerEvents.recipes(event => {
  event.remove({ output: 'tfmg:lead_axe' })
})
