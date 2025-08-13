# TopVotedCandidate Algorithm Explanation

## Overview
The `TopVotedCandidate` class efficiently tracks the leading candidate in an election at any given time. It preprocesses voting data and uses binary search for fast queries.

## Algorithm Breakdown

### Constructor: `TopVotedCandidate(int[] persons, int[] times)`

**Purpose**: Preprocess voting data to determine the leader at each timestamp.

**Key Data Structures**:
- `times[]`: Stores the timestamps (kept for binary search)
- `leads[]`: Stores the leading candidate at each timestamp
- `votes[]`: Temporary array to count votes for each person

### Example Walkthrough

Let's trace through an example:
- `persons = [0, 1, 1, 0, 0, 1, 0]`
- `times = [0, 5, 10, 15, 20, 25, 30]`

```
Initial State:
votes = [0, 0]  (assuming persons 0 and 1)
maxVotes = 0
leader = -1

Step-by-step processing:

i=0: person=0, time=0
     votes[0]++ → votes = [1, 0]
     votes[0]=1 >= maxVotes=0 → maxVotes=1, leader=0
     leads[0] = 0

i=1: person=1, time=5
     votes[1]++ → votes = [1, 1]
     votes[1]=1 >= maxVotes=1 → maxVotes=1, leader=1
     leads[1] = 1

i=2: person=1, time=10
     votes[1]++ → votes = [1, 2]
     votes[1]=2 >= maxVotes=1 → maxVotes=2, leader=1
     leads[2] = 1

i=3: person=0, time=15
     votes[0]++ → votes = [2, 2]
     votes[0]=2 >= maxVotes=2 → maxVotes=2, leader=0
     leads[3] = 0

i=4: person=0, time=20
     votes[0]++ → votes = [3, 2]
     votes[0]=3 >= maxVotes=2 → maxVotes=3, leader=0
     leads[4] = 0

i=5: person=1, time=25
     votes[1]++ → votes = [3, 3]
     votes[1]=3 >= maxVotes=3 → maxVotes=3, leader=1
     leads[5] = 1

i=6: person=0, time=30
     votes[0]++ → votes = [4, 3]
     votes[0]=4 >= maxVotes=3 → maxVotes=4, leader=0
     leads[6] = 0
```

**Final Arrays**:
```
times = [0,  5, 10, 15, 20, 25, 30]
leads = [0,  1,  1,  0,  0,  1,  0]
votes = [4, 3]  (final vote counts)
```

## Visual Timeline

```
Time:     0    5   10   15   20   25   30
Vote:     0    1    1    0    0    1    0
Leader:   0    1    1    0    0    1    0

Vote Counts Over Time:
Person 0: 1 -> 1 -> 1 -> 2 -> 3 -> 3 -> 4
Person 1: 0 -> 1 -> 2 -> 2 -> 2 -> 3 -> 3

Leadership Changes:
[0-5):   Person 0 leads (1 vote vs 0)
[5-10):  Person 1 leads (1 vote vs 1, but 1 voted more recently)
[10-15): Person 1 leads (2 votes vs 1)
[15-25): Person 0 leads (2 votes vs 2, but 0 voted more recently)
[25-30): Person 1 leads (3 votes vs 3, but 1 voted more recently)
[30+):   Person 0 leads (4 votes vs 3)
```

### Query Method: `q(int t)`

**Purpose**: Find the leading candidate at time `t` using binary search.

**Algorithm**: Modified binary search to find the largest timestamp ≤ t

```
Binary Search Visualization for q(12):
times = [0, 5, 10, 15, 20, 25, 30]
leads = [0, 1,  1,  0,  0,  1,  0]

Target time: 12

lo=0, hi=6
mid = (0+6+1)/2 = 3
times[3]=15 > 12 → hi = mid-1 = 2

lo=0, hi=2
mid = (0+2+1)/2 = 1
times[1]=5 ≤ 12 → lo = mid = 1

lo=1, hi=2
mid = (1+2+1)/2 = 2
times[2]=10 ≤ 12 → lo = mid = 2

lo=2, hi=2 → exit loop
return leads[2] = 1
```

## Key Insights

1. **Tie-breaking Rule**: When vote counts are equal, the most recent voter becomes the leader (using `>=` instead of `>`)

2. **Preprocessing**: Constructor runs in O(n) time to build the leadership timeline

3. **Fast Queries**: Each query runs in O(log n) time using binary search

4. **Space Efficiency**: Only stores essential data (`times` and `leads` arrays)

## Time Complexity
- Constructor: O(n) where n is the number of votes
- Query: O(log n) for each query

## Space Complexity
- O(n) for storing times and leads arrays