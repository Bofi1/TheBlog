import type { Schema, Struct } from '@strapi/strapi';

export interface FullImageFullImage extends Struct.ComponentSchema {
  collectionName: 'components_full_image_full_images';
  info: {
    displayName: 'Full-image';
    icon: 'landscape';
  };
  attributes: {
    image: Schema.Attribute.Media<'images', true> & Schema.Attribute.Required;
  };
}

export interface HeadingHeading extends Struct.ComponentSchema {
  collectionName: 'components_heading_headings';
  info: {
    displayName: 'Heading';
    icon: 'arrowUp';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface Item1Item1 extends Struct.ComponentSchema {
  collectionName: 'components_item_1_item_1s';
  info: {
    displayName: 'Item_1';
    icon: 'bulletList';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    imageDescription: Schema.Attribute.String;
    richText: Schema.Attribute.Blocks;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ListItemListItem extends Struct.ComponentSchema {
  collectionName: 'components_list_item_list_items';
  info: {
    displayName: 'list-item';
    icon: 'bulletList';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    itemNumber: Schema.Attribute.Integer;
    reverse: Schema.Attribute.Boolean & Schema.Attribute.Required;
    richText: Schema.Attribute.Blocks;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ParagraphParagraph extends Struct.ComponentSchema {
  collectionName: 'components_paragraph_paragraphs';
  info: {
    displayName: 'Paragraph';
    icon: 'filter';
  };
  attributes: {
    text: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'full-image.full-image': FullImageFullImage;
      'heading.heading': HeadingHeading;
      'item-1.item-1': Item1Item1;
      'list-item.list-item': ListItemListItem;
      'paragraph.paragraph': ParagraphParagraph;
    }
  }
}
