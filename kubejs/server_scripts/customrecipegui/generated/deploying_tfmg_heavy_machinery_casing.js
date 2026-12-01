// [customrecipe] type=Deploying | out=tfmg:heavy_machinery_casing | in=gtceu:invar_frame+gtceu:black_steel_plate
ServerEvents.recipes(event => {
  event.recipes.create.deploying(
    ['tfmg:heavy_machinery_casing'],
    ['gtceu:invar_frame', 'gtceu:black_steel_plate']
  )
})
