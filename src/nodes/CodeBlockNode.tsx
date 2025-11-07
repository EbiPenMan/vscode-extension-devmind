
import React, { memo } from 'react';
import { Handle, NodeResizer, Position, useConnection, NodeProps, Node } from '@xyflow/react';
import { Light as SyntaxHighlighter } from 'react-syntax-highlighter';

import { docco, darcula, vs2015 } from 'react-syntax-highlighter/dist/esm/styles/hljs';
// @ts-ignore
import { solidity, yul } from 'highlightjs-solidity';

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

export function CodeBlockNode({ data, selected, id, }: NodeProps<CodeBlockNode>) {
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
            <div className="CodeBlockNodeSyntaxHighlighter" >
                <SyntaxHighlighter language={data.language} style={vs2015} showLineNumbers="false" showInlineLineNumbers="true" wrapLongLines="true"
                // customStyle={{ padding: 0, margin: 0, width: '100%', height: '100%' }}
                >
                    {data.code}
                </SyntaxHighlighter>
            </div>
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