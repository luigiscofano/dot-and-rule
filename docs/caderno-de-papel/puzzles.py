"""Gerador e verificador exato para os cadernos de lápis e papel."""
from itertools import combinations
import json
from pathlib import Path
from random import Random

def bits(mask, n):
    return [c for c in range(n) if mask >> c & 1]

def neighbors(y, x, n):
    for a, b in ((y-1,x),(y+1,x),(y,x-1),(y,x+1)):
        if 0 <= a < n and 0 <= b < n:
            yield a, b

def runs(mask):
    return (mask & ~(mask << 1)).bit_count()

def solve(puzzle, limit=2):
    n = puzzle['size']
    targets = puzzle['columns']
    filled = [0]*n
    clear = [0]*n
    for y,x,v in puzzle.get('fixed',[]):
        if v:
            filled[y] |= 1 << x
        else:
            clear[y] |= 1 << x
    row_options = []
    for y, count in enumerate(puzzle['rows']):
        options = [sum(1<<x for x in selection) for selection in combinations(range(n), count)]
        opts = [m for m in options if m&filled[y]==filled[y] and not (m&clear[y])]
        if puzzle['game']=='latch-grid':
            opts = [m for m in opts if runs(m)==puzzle['runs'][y]]
        row_options.append(opts)
    mandatory = [[0]*n for _ in range(n+1)]
    possible = [[0]*n for _ in range(n+1)]
    for y in range(n-1,-1,-1):
        for x in range(n):
            col = [(m>>x)&1 for m in row_options[y]]
            mandatory[y][x] = mandatory[y+1][x] + int(bool(col) and all(col))
            possible[y][x] = possible[y+1][x] + int(any(col))
    paths, visits = [], 0
    stations = [tuple(cell) for cell in puzzle.get('stations',[])]
    labels = [tuple(cell) for cell in puzzle.get('docks',[])]
    def complete(seq):
        board = {(y,x) for y,m in enumerate(seq) for x in bits(m,n)}
        if not board:
            return False
        if puzzle['game']=='soundings':
            # Cada casa ocupada deve enxergar exatamente a quantidade de terra inscrita na boia.
            for y,x,k in labels:
                seen = 1
                for dy,dx in ((0,1),(0,-1),(1,0),(-1,0)):
                    a,b = y+dy,x+dx
                    while (a,b) in board:
                        seen += 1
                        a,b = a+dy,b+dx
                if seen != k:
                    return False
            return True
        graph = {v:[u for u in neighbors(*v,n) if u in board] for v in board}
        if puzzle['game']=='hush-rail':
            ends = stations[0], stations[-1]
            if any(len(edges)!=(1 if pos in ends else 2) for pos,edges in graph.items()):
                return False
            current = ends[0]
            traveled = set()
            found = []
            while current not in traveled:
                traveled.add(current)
                if current in stations:
                    found.append(current)
                unseen = [v for v in graph[current] if v not in traveled]
                if not unseen:
                    break
                current = unseen[0]
            return len(traveled)==len(board) and found==stations
        frontier=[next(iter(board))]
        reached=set(frontier)
        while frontier:
            for v in graph[frontier.pop()]:
                if v not in reached:
                    reached.add(v)
                    frontier.append(v)
        return len(reached)==len(board)
    def dfs(y, remaining, seq):
        nonlocal visits
        if len(paths)>=limit:
            return
        visits += 1
        if y==n:
            if complete(seq):
                paths.append(seq[:])
            return
        prev = seq[-1] if seq else 0
        prev2 = seq[-2] if y>=2 else 0
        for m in row_options[y]:
            if puzzle['game']=='latch-grid' and ((m&prev)&((m&prev)<<1)):
                continue
            if puzzle['game']=='hush-rail':
                for x in bits(prev,n) if prev else ():
                    degree = bool(prev&(1<<(x+1)))+bool(x and prev&(1<<(x-1)))+bool(prev2&(1<<x))+bool(m&(1<<x))
                    if degree!=(1 if (y-1,x) in (stations[0],stations[-1]) else 2):
                        break
                else:
                    degree = None
                if degree is not None:
                    continue
            nxt = [v-((m>>x)&1) for x,v in enumerate(remaining)]
            if all(lo<=v<=hi for lo,v,hi in zip(mandatory[y+1],nxt,possible[y+1])):
                dfs(y+1,nxt,seq+[m])
    dfs(0,targets,[])
    return paths,visits

def masks(cells,n):
    return [sum(1<<x for x in range(n) if (y,x) in cells) for y in range(n)]

def clues(cells,n):
    return dict(size=n, rows=[m.bit_count() for m in masks(cells,n)], columns=[sum((y,x) in cells for y in range(n)) for x in range(n)])

def path_board(r,n):
    path=[(r.randrange(n),r.randrange(n))]
    while True:
        opts=[v for v in neighbors(*path[-1],n) if v not in path and sum(u in path for u in neighbors(*v,n))==1]
        if not opts:
            return path
        path.append(r.choice(opts))

def connected_ink(r,n):
    cells={(r.randrange(n),r.randrange(n))}
    while len(cells)<round(n*n*.54):
        opts=set(v for a in cells for v in neighbors(*a,n))-cells
        opts=sorted(v for v in opts if not any({(a,b),(a+1,b),(a,b+1),(a+1,b+1)} <= cells|{v} for a in (v[0]-1,v[0]) for b in (v[1]-1,v[1])))
        if not opts:
            break
        cells.add(r.choice(opts))
    return cells

def visibility(cell, board):
    y,x=cell
    count=1
    for dy,dx in ((1,0),(-1,0),(0,1),(0,-1)):
        a,b=y+dy,x+dx
        while (a,b) in board:
            count += 1
            a,b=a+dy,b+dx
    return count

def candidate(r,game,n):
    if game=='hush-rail':
        path=path_board(r,n); ink=set(path)
        if len(path)<n*2 or any(not any(y==a for a,_ in ink) for y in range(n)) or any(not any(x==b for _,b in ink) for x in range(n)):
            return
        station_idx = sorted(r.sample(range(2,len(path)-2),2))
        st = [path[0],*(path[i] for i in station_idx),path[-1]]
        p=dict(game=game, **clues(ink,n), stations=st, fixed=[[*v,1] for v in st])
    elif game=='latch-grid':
        ink=connected_ink(r,n)
        if len(ink)<n*n*.5:
            return
        p=dict(game=game, **clues(ink,n), runs=[runs(m) for m in masks(ink,n)], fixed=[])
    else:
        ink=set(r.sample([(y,x) for y in range(n) for x in range(n)],round(n*n*.52)))
        docks=r.sample(sorted(ink),n//2)
        p=dict(game=game, **clues(ink,n), docks=[[*v, visibility(v,ink)] for v in sorted(docks)], fixed=[[*v,1] for v in sorted(docks)])
    if min(p['rows']+p['columns'])<1 or max(p['rows']+p['columns'])>=n:
        return
    truth=masks(ink,n)
    for _ in range(n):
        sol,visits=solve(p)
        if len(sol)==1:
            assert sol[0]==truth
            return {**p,'solution':truth,'visits':visits}
        wrong = next((item for item in sol if item!=truth),None)
        if wrong is None:
            return
        differing=[(y,x,(m>>x)&1) for y,m in enumerate(truth) for x in bits(m^wrong[y],n)]
        y,x,v=r.choice(differing)
        # O símbolo de terra das boias continua sendo o único número interno.
        p['fixed'].append([y,x,v])
    return

def generate():
    all_puzzles=[]
    for game, dimensions in [('hush-rail',[5,6,8]),('latch-grid',[5,6,8]),('soundings',[5,6,7])]:
        r=Random('dot-and-rule-print-'+game)
        last=0
        for phase,n in enumerate(dimensions,1):
            best=None; found=0
            for _ in range(400):
                p=candidate(r,game,n)
                if p is None or p['visits']<=last or p['visits']<12:
                    continue
                found+=1
                if best is None or p['visits']>best['visits']:
                    best=p
                if found>=6 and (phase!=3 or best['visits']>100):break
            if best is None:
                raise RuntimeError((game,phase,n,last))
            last=best['visits']
            best.update(level=phase)
            all_puzzles.append(best)
            print(game,phase,best['visits'],flush=True)
    return all_puzzles

if __name__=='__main__':
    path=Path(__file__).with_name('tabuleiros.json')
    path.write_text(json.dumps(generate(),ensure_ascii=False,indent=2)+'\n')
