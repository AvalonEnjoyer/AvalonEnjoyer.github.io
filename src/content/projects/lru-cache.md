## Project overview

An in-memory C++ key-value store exploring an LRU eviction policy. The implementation combines `std::unordered_map`, `std::list` and `std::shared_mutex`. It remains a learning project under correctness review.

## Problem statement

A bounded cache needs fast lookup and a way to track recency. Mutating keys and access order must preserve agreement between the map and the list, including when multiple threads access the cache.

## Objectives

- Support GET, SET and DELETE commands.
- Maintain most-recently-used ordering.
- Explore reader–writer locking and exclusive recency updates.

## System architecture

```text
Command loop → LRUCache
                 ├─ unordered_map: key → list iterator
                 ├─ list: most recent → least recent
                 └─ shared_mutex: access coordination
```

## Technical implementation

GET checks for a key under a shared lock, then acquires an exclusive lock, checks again, and moves the entry to the front using `list::splice`. SET and DELETE take exclusive locks. The command-line interface creates a cache with capacity two.

| Component          | Role                                   |
| ------------------ | -------------------------------------- |
| Hash map           | Locate entries by key                  |
| Doubly linked list | Maintain recency order                 |
| Shared mutex       | Coordinate access to shared structures |

## Engineering decisions and trade-offs

The map/list design targets average constant-time lookup and ordering operations; that is a data-structure property, not a measured latency result. Reads that affect recency also need exclusive mutation. The source rechecks a key after changing lock modes because the cache may change in between.

## Results and performance

Locking is present in the inspected source, but correctness under concurrent workloads and throughput have not been validated. No benchmark or production thread-safety claim is made.

## Challenges and lessons learned

Source inspection reveals a concrete issue in SET: updating an existing entry still falls through to an unconditional `push_front`, leaving a duplicate list node. This can break the map/list invariant. The source also uses `unique_lock` without explicitly including `<mutex>`. These observations define follow-up work; this portfolio does not change the project repository.

## Potential improvements

- Fix existing-key updates before inserting new nodes.
- Add invariant tests for updates, deletion and eviction.
- Validate capacity inputs and end-of-input handling.
- Add explicit includes and concurrent stress tests.
- Benchmark only after correctness is established.

## Repository and demonstration links

- [C++ cache repository](https://github.com/AvalonEnjoyer/Thread-Safe-LRU-Cache-CPP)
- [Inspected implementation](https://github.com/AvalonEnjoyer/Thread-Safe-LRU-Cache-CPP/blob/HEAD/main.cpp)
