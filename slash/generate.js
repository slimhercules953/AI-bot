const axios = require('axios');
const { AttachmentBuilder } = require('discord.js');

module.exports = {
    name: "generate",
    description: "Generates an image using Stable Diffusion",
    options: [
        {
            name: "prompt",
            description: "The prompt to generate an image",
            type: 3, // STRING
            required: true
        }
    ],
    run: async (client, interaction, args) => {
        const prompt = interaction.options.getString('prompt'); 
        
        // Defer reply since image generation may take time
        //await interaction.deferReply();

        try {
            await axios.post('https://sd.etterhome.com/sdapi/v1/options', {
                //sd_model_checkpoint: "stableDiffusion3SD3_sd3Medium.safetensors"
                sd_model_checkpoint: "epicrealism_naturalSinRC1VAE.safetensors"
            });
            // Call Stable Diffusion API
            const response = await axios.post('https://sd.etterhome.com/sdapi/v1/txt2img', {
                prompt: prompt,
                negative_prompt: "nsfw, nude, naked, nudity, porn, sex, sexual, intercourse, erotic, hentai, lewd, lingerie, panties, bra, cleavage, breasts, nipples, areola, pussy, vagina, penis, dick, erection, cock, cum, semen, orgasm, masturbation, gangbang, anal, ass, butt, bdsm, fetish, rape, molestation, groping, incest, bestiality, pornographic, explicit content, uncensored, topless, bottomless, kissing, making out, genitalia, sexual fluids, suggestive, sensual, sex toy,deformed, disfigured, mutated, distorted, extra limbs, missing limbs, incorrect proportions, unrealistic anatomy, bad anatomy, cartoonish, surreal, abstract, low quality, blurry, pixelated, poor details, poor anatomy, low resolution, unrealistic lighting, unrealistic shadows, unrealistic textures, unrealistic perspective, unrealistic composition, unrealistic details, unrealistic elements, unrealistic style, unrealistic look, unrealistic feel, unrealistic appearance, unrealistic design, unrealistic modeling, unrealistic rendering, unrealistic shading, unrealistic textures",
                steps: 30,
                width: 512,
                height: 512,
                //sampler_name: "Euler a",
                cfg_scale: 5
            });

            // Convert base64 image to buffer
            const imageBase64 = response.data.images[0];
            const imageBuffer = Buffer.from(imageBase64, 'base64');

            // Send image in Discord
            const attachment = new AttachmentBuilder(imageBuffer, { name: 'generated.png' });
            await interaction.followUp({ content: `Here is your generated image for: **${prompt}**`, files: [attachment] });
        } catch (error) {
            console.error(error);
            await interaction.followUp('Failed to generate the image.');
        }
    }
};
