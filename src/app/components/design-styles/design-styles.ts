import { Component } from '@angular/core';

@Component({
  selector: 'app-design-styles',
  imports: [],
  templateUrl: './design-styles.html',
  styleUrl: './design-styles.css'
})
export class DesignStyles {

  style_list = [
    {
      "style_id": "STY-1",
      "name": "modern",
      "description": "Clean lines, neutral colours and smooth surfaces.",
      "colour_palette": [
        { "name": "white", "hex": "#FFFFFF" },
        { "name": "warm grey", "hex": "#A8A39D" },
        { "name": "black", "hex": "#1A1A1A" }
      ]
    },
    {
      "style_id": "STY-2",
      "name": "minimalist",
      "description": "Only what is needed, with calm and clutter-free rooms.",
      "colour_palette": [
        { "name": "white", "hex": "#FFFFFF" },
        { "name": "warm grey", "hex": "#A8A39D" },
        { "name": "natural", "hex": "#D9C7A7" }
      ]
    },
    {
      "style_id": "STY-3",
      "name": "scandinavian",
      "description": "Light woods, soft textiles and plenty of daylight.",
      "colour_palette": [
        { "name": "white", "hex": "#FFFFFF" },
        { "name": "sage green", "hex": "#8DA399" },
        { "name": "natural", "hex": "#D9C7A7" }
      ]
    },
    {
      "style_id": "STY-4",
      "name": "industrial",
      "description": "Raw materials inspired by warehouses and factories.",
      "colour_palette": [
        { "name": "warm grey", "hex": "#A8A39D" },
        { "name": "terracotta", "hex": "#C8664A" },
        { "name": "black", "hex": "#1A1A1A" }
      ]
    },
    {
      "style_id": "STY-5",
      "name": "bohemian",
      "description": "Relaxed and colourful, with layered patterns.",
      "colour_palette": [
        { "name": "sage green", "hex": "#8DA399" },
        { "name": "terracotta", "hex": "#C8664A" },
        { "name": "mustard", "hex": "#D4A531" }
      ]
    },
    {
      "style_id": "STY-6",
      "name": "mid-century",
      "description": "Retro 1950s shapes with tapered legs and warm wood.",
      "colour_palette": [
        { "name": "navy", "hex": "#1F2A44" },
        { "name": "mustard", "hex": "#D4A531" },
        { "name": "natural", "hex": "#D9C7A7" }
      ]
    },
    {
      "style_id": "STY-7",
      "name": "traditional",
      "description": "Classic furniture, rich colours and symmetry.",
      "colour_palette": [
        { "name": "navy", "hex": "#1F2A44" },
        { "name": "terracotta", "hex": "#C8664A" },
        { "name": "natural", "hex": "#D9C7A7" }
      ]
    },
    {
      "style_id": "STY-8",
      "name": "coastal",
      "description": "Bright and airy rooms inspired by the seaside.",
      "colour_palette": [
        { "name": "white", "hex": "#FFFFFF" },
        { "name": "navy", "hex": "#1F2A44" },
        { "name": "natural", "hex": "#D9C7A7" }
      ]
    }
  ];

}