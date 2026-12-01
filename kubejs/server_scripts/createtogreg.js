ServerEvents.recipes(event => {
  // Örnek: kazein 9 ingot → block
  event.recipes.create.mixing('gtceu:casein_plastic_block', [
    '9x gtceu:casein_plastic_ingot'
  ]).heated().id('gtc:heated_press/casein_block')

  // Genel: GT compressor tariflerini heated mixing'e kopyala
  event.forEachRecipe({ type: 'gtceu:compressor' }, recipe => {
    try {
      const id = recipe.getId()
      if (!id) return
      const path = String(id).replace(':', '_')

      const ingredients = []
      recipe.getOriginalRecipeIngredients().forEach(ing => {
        ingredients.push(ing)
      })

      const results = recipe.getOriginalRecipeResults
        ? recipe.getOriginalRecipeResults()
        : null
      if (!results || results.length === 0) return

      event.recipes.create.mixing(results, ingredients)
        .heated()
        .id('gtc:heated_press/' + path)
    } catch (e) {
      // bu sürümde API farklıysa atla; elle eklenir
    }
  })
})
ServerEvents.recipes(event => {
  event.forEachRecipe({ type: 'gtceu:macerator' }, recipe => {
    try {
      const id = String(recipe.getId())
      const path = id.replace(':', '_').replace(/[^a-z0-9_]/g, '_')

      const ingredients = []
      recipe.getOriginalRecipeIngredients().forEach(ing => ingredients.push(ing))

      // çıktılar: Create milling/crushing item list ister
      const outputs = []
      // KubeJS sürümüne göre:
      if (recipe.getOriginalRecipeResults) {
        recipe.getOriginalRecipeResults().forEach(r => outputs.push(r))
      }
      if (outputs.length === 0 || ingredients.length === 0) return

      // Millstone
      event.recipes.create.milling(outputs, ingredients)
        .id('gtc:milling/' + path)

      // Crushing wheels (aynı I/O; istersen bonus şans eklenir)
      event.recipes.create.crushing(outputs, ingredients)
        .id('gtc:crushing/' + path)
    } catch (e) {
      // API uyuşmazsa bu tarifi atla
    }
  })
})
ServerEvents.recipes(event => {
  event.forEachRecipe({ type: 'gtceu:ore_washer' }, recipe => {
    try {
      const id = String(recipe.getId())
      const path = id.replace(':', '_').replace(/[^a-z0-9_]/g, '_')

      const ingredients = []
      recipe.getOriginalRecipeIngredients().forEach(ing => ingredients.push(ing))

      const outputs = []
      if (recipe.getOriginalRecipeResults) {
        recipe.getOriginalRecipeResults().forEach(r => outputs.push(r))
      }
      if (!ingredients.length || !outputs.length) return

      // Create encased fan = splashing
      event.recipes.create.splashing(outputs, ingredients)
        .id('gtc:splashing/' + path)
    } catch (e) {}
  })
})