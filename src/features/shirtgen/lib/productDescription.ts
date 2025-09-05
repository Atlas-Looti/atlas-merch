export const PRODUCT_DESCRIPTION_TEMPLATE = (user: any, prompt: string, promptChain?: string[]) => {
  const chainText = promptChain && promptChain.length > 0 
    ? `\n\n🔗 Design Evolution:\n${promptChain.map((p, i) => `${i + 1}. ${p}`).join('\n')}`
    : '';
  
  return `🎨 Premium AI-Generated Design T-Shirt

Turn imagination into fashion with this unique AI-created design. Each piece is a one-of-a-kind artwork, generated from creative prompts and printed on premium quality apparel.

💡 Original Prompt: "${prompt}"${chainText}

✨ Features:
• Unique AI-generated artwork
• Premium quality 100% cotton fabric
• Vibrant, fade-resistant printing
• Comfortable regular fit
• Machine washable

📏 Available Sizes: S, M, L, XL, 2XL, 3XL

🎁 Perfect for:
• Art enthusiasts
• Tech lovers
• Unique gift ideas
• Statement pieces
• Creative expression

Made with cutting-edge AI technology and printed with care. Each design is a conversation starter and a piece of wearable art.

#AIArt #UniqueDesign #PremiumTShirt #WearableArt`;
};