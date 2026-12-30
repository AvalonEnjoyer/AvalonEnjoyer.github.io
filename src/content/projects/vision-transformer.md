## Project overview

A PyTorch implementation of Vision Transformer components, written to study how image patches become a sequence and how transformer blocks process that sequence. This is a learning implementation, not a claim of novel architecture research.

## Problem statement

Implementing an architecture from a paper requires translating mathematical notation into modules with consistent tensor shapes. Attention, position information and residual connections must fit together.

## Objectives

- Implement patch and positional embeddings.
- Compose multi-head self-attention and MLP blocks.
- Build a configurable transformer encoder and classification head.

## System architecture

```text
Image → patch projection → class token + position embeddings
      → transformer encoder blocks → classification head
```

The source separates patch embedding, attention, MLP and encoder blocks into classes.

## Technical implementation

`models/vit.py` defines `PatchEmbedding`, `MultiHeadSelfAttentionBlock`, `MLPBlock`, `TransformerEncoderBlock` and `ViT`. A strided `Conv2d` projects image patches, then the sequence receives a learned class token and positional embeddings. Attention uses `nn.MultiheadAttention` with `batch_first=True`. Encoder blocks use layer normalisation, an MLP with GELU, and residual additions.

## Engineering decisions and trade-offs

Explicit modules make the architecture inspectable while relying on PyTorch for attention primitives. Patch size controls sequence length; smaller patches create more tokens and more attention work. Input images must satisfy the implementation’s square-image and patch-divisibility assumptions.

## Results and performance

The repository provides a custom architecture implementation and experiment notebooks. This case study does not claim benchmark parity with the original paper or report an unverified accuracy result.

## Challenges and lessons learned

Tensor layout is an important implementation concern: convolutional features are flattened and permuted into batch–sequence–embedding order. Residual additions require matching dimensions throughout the encoder. The modular design makes these boundaries visible.

## Potential improvements

- Add tests for supported image sizes and patch sizes.
- Record experiment settings and evaluation outputs.
- Compare against a reference implementation under identical settings.
- Profile attention memory use as sequence length changes.

## Repository and demonstration links

- [Vision Transformer repository](https://github.com/AvalonEnjoyer/pytorch-ViT-paper-replication)
- [Architecture implementation](https://github.com/AvalonEnjoyer/pytorch-ViT-paper-replication/blob/HEAD/models/vit.py)
