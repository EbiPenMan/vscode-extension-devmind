
import React, { memo } from 'react';
import { Handle, NodeResizer, Position, useConnection, NodeProps, Node } from '@xyflow/react';
import { Light as SyntaxHighlighter } from 'react-syntax-highlighter';

import { docco, darcula, vs2015 } from 'react-syntax-highlighter/dist/esm/styles/hljs';
// @ts-ignore
import { solidity, yul } from 'highlightjs-solidity';
import { CodeBlock } from 'react-code-block';

import { themes } from 'prism-react-renderer';

SyntaxHighlighter.registerLanguage('solidity', solidity);
SyntaxHighlighter.registerLanguage('yul', yul);
interface CodeBlockNodeData extends Record<string, unknown> {
    code: string;
    language: string;
}

// type CodeBlockNodeProps = Node<{
//     data: CodeBlockNodeData;
//     selected: boolean;
//     id: string;
// }, 'number'>;

type CodeBlockNodeType = Node<CodeBlockNodeData>;
type Props = NodeProps<CodeBlockNodeType>;

export function CodeBlockNodeNew({ data, selected, id, }: NodeProps<CodeBlockNodeNew>) {
    const connection = useConnection();
    const isTarget = connection.inProgress && connection.fromNode.id !== id;
    return (
        <>
            <NodeResizer
                color="#ff0071"
                isVisible={selected}
                minWidth={100}
                minHeight={30}
            />


            <CodeBlock code={data.code} language={data.language} theme={themes.dracula}>
                <CodeBlock.Code className="bg-gray-900 p-6 rounded-xl shadow-lg">
                    <div className="table-row">
                        <CodeBlock.LineNumber className="table-cell pr-4 text-sm text-gray-500 text-right select-none" />
                        <CodeBlock.LineContent className="table-cell">
                            <CodeBlock.Token />
                        </CodeBlock.LineContent>
                    </div>
                </CodeBlock.Code>
            </CodeBlock>


            {!connection.inProgress && (
                <Handle
                    className="customHandle"
                    position={Position.Right}
                    type="source"
                />
            )}
            {/* We want to disable the target handle, if the connection was started from this node */}
            {(!connection.inProgress || isTarget) && (
                <Handle className="customHandle" position={Position.Left} type="target" isConnectableStart={false} />
            )}
        </>
    );
}