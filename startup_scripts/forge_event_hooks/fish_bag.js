// See the other part of this in `kubejs/server_scripts/custom_item_logic/fish_bag.js`!

// Event docs: https://lexxie.dev/forge/1.18.2/net/minecraftforge/event/entity/player/FillBucketEvent.html
onForgeEvent('net.minecraftforge.event.entity.player.FillBucketEvent', (event) => global.stealFishFromDeployer(event))

const $DeployerFakePlayer = java('com.simibubi.create.content.kinetics.deployer.DeployerFakePlayer')

global.stealFishFromDeployer = event => {
    if (!(event.player instanceof $DeployerFakePlayer)) return

    const oldBucketId = event.getEmptyBucket().getItem().getRegistryName()
    if (oldBucketId == 'minecraft:cod_bucket') {
        event.setCanceled(true) // Forbid deployers from using these
    }
}