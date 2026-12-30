## Project overview

FoodVision Big is a learning project connecting a PyTorch food classifier to a Gradio interface. The repository includes a training notebook and saved EfficientNet-B2 weights. It follows the model-deployment material from the Learn PyTorch course.

## Problem statement

Image classification involves more than a trained model: input preprocessing, class mappings and an inference interface need to agree. This project explores that complete path for food photographs.

## Objectives

- Adapt a pretrained EfficientNet-B2 model to Food101.
- Experiment with fine-tuning selected backbone layers.
- Make predictions available through a simple interactive interface.

## System architecture

The following is a conceptual summary of the training and inference workflow, not an infrastructure deployment specification.

```text
Food101 → transforms → EfficientNet-B2 → saved weights
Image upload → preprocessing → inference → class predictions
```

## Technical implementation

The notebook uses `torchvision.models.efficientnet_b2` and its pretrained weights. It replaces the classifier for 101 classes and explores unfreezing different backbone blocks. Training utilities are separated into modules for data setup, model construction and training. The linked Hugging Face Space provides the public demonstration entry point.

## Engineering decisions and trade-offs

Transfer learning provides a starting representation instead of training all features from scratch. Unfreezing additional layers expands the trainable model but also increases training work and the need to monitor generalisation. The notebook explores this choice rather than establishing one universal configuration.

## Results and performance

The source establishes an implementation and saved weights. A reproducible evaluation linking the reported accuracy to the exact deployed checkpoint has not yet been established, so no accuracy or latency benchmark is presented here.

## Challenges and lessons learned

A useful engineering concern in this workflow is keeping training transforms and inference preprocessing consistent. Checkpoint naming and experiment tracking also matter when comparing fine-tuning runs. These are observations from the implementation, not claims of measured improvement.

## Potential improvements

- Publish a reproducible evaluation for the deployed checkpoint.
- Record per-class errors and failure examples.
- Measure inference latency on named hardware.
- Add tests for preprocessing and class-label ordering.

## Repository and demonstration links

- [Source and training notebook](https://github.com/AvalonEnjoyer/pytorch-model-deployment)
- [FoodVision Big on Hugging Face Spaces](https://huggingface.co/spaces/AvalonEnjoyer/FoodVision_Big)
- [Learning reference: Learn PyTorch](https://www.learnpytorch.io/09_pytorch_model_deployment/)
