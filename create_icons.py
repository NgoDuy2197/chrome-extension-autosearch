# -*- coding: utf-8 -*-
"""
Script to create PNG icons from SVG
"""

import os
from PIL import Image

def create_simple_icon(output_path, size):
    """Create a simple gradient icon"""
    # Create new image with gradient background
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    
    # Create gradient from blue to purple
    for y in range(size):
        for x in range(size):
            # Blue to purple gradient
            r = int(102 + (x / size) * 54)
            g = int(126 + (y / size) * 54)
            b = int(234 + (x / size) * 18)
            img.putpixel((x, y), (r, g, b, 255))
    
    # Add white circle in center
    center = size // 2
    radius = size // 4
    
    for y in range(size):
        for x in range(size):
            dx = x - center
            dy = y - center
            distance = (dx*dx + dy*dy) ** 0.5
            
            if distance < radius:
                img.putpixel((x, y), (255, 255, 255, 255))
            elif distance < radius + 2:
                img.putpixel((x, y), (200, 200, 200, 255))
    
    # Save file
    img.save(output_path, 'PNG')
    print("Created {} ({}x{})".format(output_path, size, size))

def main():
    """Main function"""
    print("Creating Chrome Extension icons...")
    
    # Required icon sizes
    sizes = [16, 32, 48, 128]
    
    # Create icons directory if not exists
    if not os.path.exists('icons'):
        os.makedirs('icons')
    
    # Create icons
    for size in sizes:
        output_path = 'icons/icon{}.png'.format(size)
        create_simple_icon(output_path, size)
    
    print("\nDone! Icons created:")
    for size in sizes:
        print("   - icons/icon{}.png".format(size))

if __name__ == "__main__":
    main() 