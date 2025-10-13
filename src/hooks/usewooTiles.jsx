// src/hooks/usewooTiles.js
import { useEffect, useState } from 'react';
import axios from 'axios';

const baseURL = import.meta.env.VITE_WC_BASE_URL;
const consumerKey = import.meta.env.VITE_WC_CONSUMER_KEY;
const consumerSecret = import.meta.env.VITE_WC_CONSUMER_SECRET;

// Helper function to format the ACF field name into a displayable category name
const formatAcfFieldName = (fieldName) => {
    // A mapping for special cases to ensure consistency.
    const specialCaseMap = {
        'kitchen1_image': 'Kitchen',
        'kitchen_image': 'Kitchen',
        'bedroom_image': 'Bedroom',
        'living-room': 'Living Room', // Ensure this matches your actual ACF field name if it's hyphenated
        'office_image': 'Office',
        'office_image2': 'Office',
        'shop_image': 'Shop',
        'shop_image3': 'Shop',
        'shop_image4': 'Shop',
        'bathroom_image': 'Bathroom',
        'residential_image':'Living Room',
        'kitchen_2':'Kitchen',
        'shop_image5' : 'Shop',
        'office_image4' : 'Office',
        'office_image3': 'Office',
        'kitchen2_image_':'Kitchen'
        // CAUTION: If 'kitchen_2' is a *separate* ACF field holding images for Kitchen, this is okay.
                               // If it's an image *within* a 'kitchen_gallery' field, this entry is redundant
                               // and should be removed, as the gallery images are already grouped under 'Kitchen'.
    };

    if (specialCaseMap[fieldName.toLowerCase()]) {
        return specialCaseMap[fieldName.toLowerCase()];
    }

    // Remove known suffixes first, case-insensitive
    let formatted = fieldName.replace(/_image$/i, '')
                             .replace(/_photo$/i, '')
                             .replace(/_gallery$/i, ''); // ADDED: to correctly format gallery field names

    // Replace underscores with spaces
    formatted = formatted.replace(/_/g, ' ');

    // Capitalize each word (handle hyphenated names like 'living-room')
    formatted = formatted.split(/[\s-]/).map(word => {
        return word.charAt(0).toUpperCase() + word.slice(1);
    }).join(' '); // Re-join with space for consistent display

    return formatted.trim();
};

const usewooTiles = () => {
    const [tiles, setTiles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchTiles = async () => {
            if (!baseURL || !consumerKey || !consumerSecret) {
                console.error('Missing API Credentials. Please ensure VITE_WC_BASE_URL, VITE_WC_CONSUMER_KEY, and VITE_WC_CONSUMER_SECRET are set in your .env file.');
                setError("Missing API Credentials. Check your .env file.");
                setLoading(false);
                return;
            }

            try {
                const response = await axios.get(`${baseURL}/wp-json/wc/v3/products`, {
                    auth: {
                        username: consumerKey,
                        password: consumerSecret,
                    },
                    params: {
                        // Ensure ACF fields are included in the API response.
                        // The ACF to REST API plugin should handle this automatically.
                        // No specific `_fields` param needed here if you rely on the plugin.
                    }
                });

                const formattedTiles = response.data.map(product => {
                    const mainImage = product.images && product.images.length > 0 ? product.images[0].src : '';

                    const acfRoomImages = {};
                    if (product.acf) {
                        // IMPORTANT: This list must contain the EXACT ACF field names you've set up in WordPress.
                        // If you use ACF Pro Gallery fields, their names (e.g., 'kitchen_gallery') should be here.
                        const roomImageFieldNames = [
                            'kitchen_image',     // Example individual image field
                            'Bedroom_Image',     // Example individual image field
                            'bedroom',           // Example individual image field
                            'commercial',        // Example individual image field
                            'living-room',       // Example individual image field
                            'office_image',      // Example individual image field
                            'shop_image',        // Example individual image field
                            'bathroom_image',    // Example individual image field
                            'kitchen1_image',    // Example individual image field
                            'kitchen_2',  
                            'shop_image3',
                            'shop_image4',
                            "residential_image",
                            'office_image2',
                            'kitchen2_image_',
                            'office_image3',
                            'office_image4',
                            'shop_image5'

                                   // Example individual image field (if it's a separate field)
                            // Add your ACF Gallery field names here if applicable:
                            // 'kitchen_gallery',
                            // 'bedroom_gallery',
                            // 'living_room_gallery',
                            // 'office_gallery',
                            // etc.
                        ];

                        for (const acfFieldName of roomImageFieldNames) {
                            if (Object.prototype.hasOwnProperty.call(product.acf, acfFieldName)) {
                                const acfValue = product.acf[acfFieldName];

                                let imageUrls = [];

                                // Logic to parse different ACF field types (Image field, Gallery field, etc.)
                                // Ensure this accurately reflects how your ACF fields are configured
                                if (typeof acfValue === 'string' && acfValue.startsWith('http')) {
                                    // Case 1: Direct URL string (e.g., from a Text field or URL field)
                                    imageUrls = [acfValue];
                                } else if (typeof acfValue === 'object' && acfValue !== null && acfValue.url && acfValue.url.startsWith('http')) {
                                    // Case 2: ACF Image field object {id: ..., url: "...", ...}
                                    imageUrls = [acfValue.url];
                                } else if (Array.isArray(acfValue) && acfValue.every(item => typeof item === 'string' && item.startsWith('http'))) {
                                    // Case 3: Array of URL strings (e.g., from a Repeater field with a URL sub_field)
                                    imageUrls = acfValue;
                                } else if (Array.isArray(acfValue) && acfValue.every(item => typeof item === 'object' && item !== null && item.url && item.url.startsWith('http'))) {
                                    // Case 4: Array of image objects (e.g., from an ACF Gallery field)
                                    imageUrls = acfValue.map(item => item.url);
                                }

                                if (imageUrls.length > 0) {
                                    const categoryName = formatAcfFieldName(acfFieldName);
                                    // Aggregate images under the consistent category name
                                    if (acfRoomImages[categoryName]) {
                                        acfRoomImages[categoryName] = [...acfRoomImages[categoryName], ...imageUrls];
                                    } else {
                                        acfRoomImages[categoryName] = imageUrls;
                                    }
                                }
                            }
                        }
                    }

                    const sizeAttribute = product.attributes.find(attr => attr.name === 'Size');
                    const finishAttribute = product.attributes.find(attr => attr.name === 'Finish');
                    const colorAttribute = product.attributes.find(attr => attr.name === 'Color');

                    const size = sizeAttribute && sizeAttribute.options.length > 0 ? sizeAttribute.options[0] : '';
                    const finish = finishAttribute && finishAttribute.options.length > 0 ? finishAttribute.options[0] : '';
                    const color = colorAttribute && colorAttribute.options.length > 0 ? colorAttribute.options[0] : '';

                    const tileData = {
                        id: product.id,
                        title: product.name,
                        image: mainImage,
                        price: product.price,
                        link: product.permalink,
                        acfRoomImages: acfRoomImages,
                        type: product.type,
                        sku: product.sku,
                        size: size,
                        finish: finish,
                        color: color,
                    };

                    console.log(`Processed Tile: ${tileData.title} (ID: ${tileData.id})`);
                    console.log('ACF Room Images:', tileData.acfRoomImages);

                    return tileData;
                });
                setTiles(formattedTiles);
            } catch (err) {
                console.error('Error fetching WooCommerce products:', err);
                setError(err.response?.data?.message || err.message || 'Error loading products');
            } finally {
                setLoading(false);
            }
        };

        fetchTiles();
    }, [baseURL, consumerKey, consumerSecret]);

    return { tiles, loading, error };
};

export default usewooTiles;