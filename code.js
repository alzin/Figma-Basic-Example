"use strict";
// Show the UI panel
figma.showUI(__html__, { width: 300, height: 200 });
// Listen for messages from the UI
figma.ui.onmessage = (msg) => {
    if (msg.type === 'create-rectangle') {
        const nodes = [];
        // Create a rectangle
        const rect = figma.createRectangle();
        rect.x = figma.viewport.center.x;
        rect.y = figma.viewport.center.y;
        rect.resize(msg.width, msg.height);
        // Apply a fill color
        rect.fills = [{
                type: 'SOLID',
                color: { r: msg.color.r, g: msg.color.g, b: msg.color.b }
            }];
        // Add corner radius if specified
        rect.cornerRadius = msg.cornerRadius || 0;
        // Add to current page and select it
        figma.currentPage.appendChild(rect);
        nodes.push(rect);
        figma.currentPage.selection = nodes;
        figma.viewport.scrollAndZoomIntoView(nodes);
        // Send confirmation back to UI
        figma.ui.postMessage({ type: 'created', name: rect.name });
    }
    if (msg.type === 'cancel') {
        figma.closePlugin();
    }
};
