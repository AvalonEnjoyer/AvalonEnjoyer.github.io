## Project overview

Audio-classification experiments using ShipsEar and UrbanSound8K, represented by public PyTorch repositories and notebooks. The work explores the transition from audio signals to model inputs.

## Problem statement

Audio recordings differ in length and acoustic content. Classification experiments need a consistent preprocessing and representation pipeline before model comparisons become meaningful.

## Objectives

- Explore environmental-audio classification.
- Work with PyTorch datasets and training code.
- Investigate time–frequency representations and feature extraction.

## System architecture

The following is a conceptual audio-classification workflow rather than a verified description of every experiment.

```text
Audio recording → preprocessing → signal representation
                → classifier → predicted sound category
```

## Technical implementation

The ShipsEar repository contains a notebook, an engine module and saved model weights. The UrbanSound8K repository provides an experiment notebook. Spectrograms, mel filterbanks and MFCCs are relevant areas of investigation; this summary does not claim every technique is implemented in each repository.

## Engineering decisions and trade-offs

Representation choice changes which aspects of a signal are available to a model. Fixed input sizes simplify batching, while segmenting or padding recordings requires care. Experiments need documented data splits before results can be compared reliably.

## Results and performance

Public experiment artifacts are available. No accuracy, generalisation or speed result is reported here without a reproducible evaluation record.

## Challenges and lessons learned

The work highlights preprocessing consistency, dataset organisation and the relationship between a signal and its representation. Stronger conclusions require documented split definitions and evaluation outputs.

## Potential improvements

- Document preprocessing for each dataset.
- Record sample rates, segment lengths and split construction.
- Compare feature representations under controlled settings.
- Publish confusion matrices and reproducible evaluation commands.

## Repository and demonstration links

- [ShipsEar experiments](https://github.com/AvalonEnjoyer/Audio-classification-ShipsEar)
- [UrbanSound8K experiments](https://github.com/AvalonEnjoyer/Audio-classification-Urban8K)
