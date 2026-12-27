onForgeEvent('net.minecraftforge.event.entity.player.PlayerEvent$BreakSpeed', (event) => global.applyGlobalToolSpeedMultiplier(event))
// Event docs: https://lexxie.dev/forge/1.18.2/net/minecraftforge/event/entity/player/PlayerEvent.BreakSpeed.html
global.applyGlobalToolSpeedMultiplier = event => {
    const item = event.getPlayer().getMainHandItem()
    const itemId = item.item.getRegistryName()

    let resultingSpeed = event.getNewSpeed()

    if (itemId == 'immersiveengineering:buzzsaw') {
        const sawHead = item.item.getHead(item)
        if (sawHead.item.getRegistryName() != 'immersiveengineering:rockcutter') { // Only buff woodcutting
            resultingSpeed *= 3
        }
    }

    event.setNewSpeed(resultingSpeed)
}