"""Inventário estrutural das funções Python mantidas, sem executar o código."""

import ast
import json
import sys


DECISIONS = (ast.If, ast.IfExp, ast.For, ast.While, ast.Try, ast.Match)
FUNCTIONS = (ast.FunctionDef, ast.AsyncFunctionDef)


def describe_function(function):
    """Mede a extensão e as decisões sintáticas, não a qualidade subjetiva."""
    return {
        "name": function.name,
        "line": function.lineno,
        "lines": function.end_lineno - function.lineno + 1,
        "decisions": sum(isinstance(node, DECISIONS) for node in ast.walk(function)),
    }


def main():
    syntax = ast.parse(sys.stdin.read())
    functions = [
        describe_function(node) for node in ast.walk(syntax) if isinstance(node, FUNCTIONS)
    ]
    print(json.dumps(sorted(functions, key=lambda function: function["line"])))


if __name__ == "__main__":
    main()
